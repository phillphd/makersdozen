/**
 * Ingest the old mof1.network WordPress (WXR) export into interview YAML
 * files matching this site's content model.
 *
 *   node scripts/ingest-wxr.mjs [path-to-export.xml]
 *
 * - One YAML per interview in content/interviews/
 * - Portraits + work samples downloaded from the (still live) old site,
 *   resized and converted to WebP in public/images/
 * - content/import-report.md lists every guess that needs a human pass
 *   (disciplines, bio stubs, Instagram-guessed links, menu parses).
 *
 * Reruns are cheap: images already on disk are not re-downloaded, and
 * existing YAML files are NOT overwritten (they may carry hand edits) —
 * pass --force to regenerate them anyway.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import YAML from "yaml";
import sharp from "sharp";

const XML_PATH =
  process.argv[2] ?? "/Users/patrick/Desktop/mof1network.WordPress.2026-08-16.xml";
const ROOT = path.join(import.meta.dirname, "..");
const CONTENT_DIR = path.join(ROOT, "content", "interviews");
const IMAGES_DIR = path.join(ROOT, "public", "images");
mkdirSync(CONTENT_DIR, { recursive: true });
mkdirSync(IMAGES_DIR, { recursive: true });

const ACCENT_CYCLE = ["blue", "purple", "green", "gold"];

// ---------- parse WXR ----------

const xml = readFileSync(XML_PATH, "utf8");
const items = [...xml.matchAll(/<item>(.*?)<\/item>/gs)].map((m) => m[1]);
const posts = items.filter((i) => i.includes("<wp:post_type><![CDATA[post]]>"));
const attachments = items.filter((i) =>
  i.includes("<wp:post_type><![CDATA[attachment]]>")
);

const grab = (tag, s) => {
  const m = s.match(
    new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?(.*?)(?:\\]\\]>)?</${tag}>`, "s")
  );
  return m ? m[1].trim() : "";
};

const metaOf = (item) =>
  Object.fromEntries(
    [...item.matchAll(
      /<wp:postmeta>\s*<wp:meta_key><!\[CDATA\[([^\]]+)\]\]><\/wp:meta_key>\s*<wp:meta_value><!\[CDATA\[(.*?)\]\]><\/wp:meta_value>/gs
    )].map((m) => [m[1], m[2].trim()])
  );

const attachmentUrls = Object.fromEntries(
  attachments
    .map((a) => [grab("wp:post_id", a), grab("wp:attachment_url", a)])
    .filter(([id, url]) => id && url)
);

// ---------- helpers ----------

function firstSentence(text, max = 140) {
  const s = text.split(/(?<=[.!?])\s+/)[0] ?? text;
  if (s.length <= max) return s;
  const cut = s.slice(0, max).replace(/\s+\S*$/, "");
  return `${cut}…`;
}

const DISCIPLINE_RULES = [
  ["Illustration", /illustrat|draw(?:ing)?\b|comic|mural|sketch|\bink\b|cartoon|doodle|paint/g],
  ["Photography", /photograph|\bphoto\b|camera|darkroom|\blens\b/g],
  ["Video", /\bvideo\b|filmmak|animat|motion design|documentar|cinemat|\bfilms?\b/g],
  ["Music", /\bmusic\b|\bsongs?\b|\bband\b|\balbum\b|guitar|synth|\baudio\b|podcast/g],
  ["Design", /design|typograph|letter(?:ing)?|brand|\bfont\b|\bcraft\b|develop|\bcode\b|\bwrit(?:er|ing)\b/g],
];

function guessDiscipline(haystack) {
  const hay = haystack.toLowerCase();
  let best = "Design";
  let bestScore = 0;
  for (const [name, re] of DISCIPLINE_RULES) {
    const score = (hay.match(re) ?? []).length;
    if (score > bestScore) {
      best = name;
      bestScore = score;
    }
  }
  return { discipline: best, score: bestScore };
}

function parseSocial(a12, website, flags) {
  const links = [];
  const domain = website
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/+$/, "");
  links.push({ label: domain, url: website });

  const seen = new Set();
  for (const m of a12.matchAll(/@([A-Za-z0-9_.]+)/g)) {
    const handle = m[1].replace(/\.+$/, "");
    if (!handle || seen.has(handle.toLowerCase())) continue;
    seen.add(handle.toLowerCase());
    const ctx = a12
      .slice(Math.max(0, m.index - 30), m.index + handle.length + 30)
      .toLowerCase();
    let url;
    if (/twitter|tweet/.test(ctx)) {
      url = `https://twitter.com/${handle}`;
    } else if (/instagram|insta\b|\big\b/.test(ctx)) {
      url = `https://instagram.com/${handle}`;
    } else {
      url = `https://instagram.com/${handle}`;
      flags.push(`link @${handle} → Instagram (guessed)`);
    }
    links.push({ label: `@${handle}`, url });
  }
  return links;
}

function parseMenu(text) {
  if (text.length >= 160 || (text.match(/,/g) ?? []).length < 2) return null;
  const items = text
    .split(/,\s*/)
    .flatMap((part, i, arr) =>
      i === arr.length - 1 ? part.split(/\s+and\s+(?=\S)/) : [part]
    )
    .map((s) => s.replace(/^and\s+/i, "").replace(/\.\s*$/, "").trim())
    .filter(Boolean);
  if (items.length < 3 || items.length > 6) return null;
  if (items.some((i) => i.length > 45)) return null;
  // Comma-separated *clauses* aren't a menu — reject items that read like
  // sentence fragments rather than dishes.
  const clauseStart =
    /^(if|they|it|it's|its|so|but|because|there|you|that|which|when|then|though|also|i)\b/i;
  if (items.some((i) => clauseStart.test(i))) return null;
  return items;
}

async function importImage(attId, outName, maxWidth, flags, what) {
  const url = attachmentUrls[attId];
  if (!attId || !url) {
    flags.push(`missing ${what}`);
    return null;
  }
  const outPath = path.join(IMAGES_DIR, outName);
  if (!existsSync(outPath)) {
    const res = await fetch(url);
    if (!res.ok) {
      flags.push(`${what} download failed (${res.status}): ${url}`);
      return null;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await sharp(buf)
      .rotate() // respect EXIF orientation
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(outPath);
  }
  const meta = await sharp(outPath).metadata();
  return { src: `/images/${outName}`, width: meta.width, height: meta.height };
}

// ---------- build interviews ----------

const parsed = posts
  .map((p) => ({
    name: grab("title", p),
    slug: grab("wp:post_name", p),
    date: grab("wp:post_date", p).slice(0, 10),
    meta: metaOf(p),
  }))
  .sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug));

const report = [];
let written = 0;

for (let idx = 0; idx < parsed.length; idx++) {
  const { name, slug, date, meta } = parsed[idx];
  const volume = idx + 1;
  const flags = [];

  const qa = Array.from({ length: 13 }, (_, i) => ({
    question: meta[`qa_${i}_question`] ?? "",
    answer: (meta[`qa_${i}_answer`] ?? "").trim(),
  }));

  if (!/where can people find you/i.test(qa[12].question)) {
    flags.push(`slot-13 question field looks corrupted (was: "${qa[12].question.slice(0, 60)}…") — check answer`);
  }

  // discipline guess from everything the maker wrote
  const { discipline, score } = guessDiscipline(
    [meta.website, ...qa.map((q) => q.answer)].join(" ")
  );
  if (score === 0) flags.push("discipline defaulted (no keyword hits)");

  // bio stub
  const a0 = qa[0].answer;
  const bio =
    a0.length > name.length + 6
      ? firstSentence(a0)
      : firstSentence(qa[1].answer);

  // images
  const portrait = await importImage(meta.image, `${slug}.webp`, 1200, flags, "portrait");
  const work1 = await importImage(meta.work_sample_1, `${slug}-work-1.webp`, 1600, flags, "work sample 1");
  const work2 = await importImage(meta.work_sample_2, `${slug}-work-2.webp`, 1600, flags, "work sample 2");

  // answers
  const answers = [];
  for (let i = 0; i < 13; i++) {
    const q = i + 1;
    const text = qa[i].answer;
    if (!text) {
      flags.push(`Q${q} answer empty`);
      continue;
    }
    if (q === 3 && text.length <= 90) {
      answers.push({ q, type: "moment", accent: "purple", style: "script", quote: text.replace(/^["“]|["”]$/g, "") });
    } else if (q === 6 && text.length <= 60) {
      answers.push({ q, type: "moment", accent: "blue", style: "headline", quote: text.replace(/\.$/, "") });
    } else if (q === 7) {
      const items = parseMenu(text);
      if (items) {
        answers.push({ q, type: "menu", items: items.map((label) => ({ label })) });
        flags.push(`Q7 parsed into ${items.length} menu items`);
      } else {
        answers.push({ q, type: "text", body: text });
      }
    } else if (q === 10 && text.length <= 120) {
      answers.push({ q, type: "lightning", style: "block", body: text });
    } else if (q === 11 && text.length <= 40) {
      answers.push({ q, type: "lightning", style: "script", body: text.replace(/\.$/, "") + "." });
    } else if (q === 13) {
      answers.push({
        q,
        type: "social",
        links: parseSocial(text, meta.website ?? "", flags),
        note: text,
      });
    } else {
      answers.push({ q, type: "text", body: text });
    }
  }

  const interview = {
    name,
    slug,
    volume,
    date,
    discipline,
    accent: ACCENT_CYCLE[volume % 4],
    bio,
    ...(portrait ? { portrait: portrait.src } : {}),
    ...(work1 || work2
      ? {
          gallery: [work1, work2].filter(Boolean).map((img) => ({
            src: img.src,
            caption: `Work by ${name.split(" ")[0]}`,
            ratio: `${img.width}/${img.height}`,
          })),
        }
      : {}),
    answers,
  };

  const yamlPath = path.join(CONTENT_DIR, `${slug}.yaml`);
  if (existsSync(yamlPath) && !process.argv.includes("--force")) {
    process.stdout.write(`vol ${String(volume).padStart(2)} ${slug} — exists, skipped (use --force)\n`);
    continue;
  }
  writeFileSync(yamlPath, YAML.stringify(interview, { lineWidth: 0 }));
  written++;
  report.push({ volume, name, slug, discipline, score, bio, flags });
  process.stdout.write(`vol ${String(volume).padStart(2)} ${slug} ✓${flags.length ? ` (${flags.length} flags)` : ""}\n`);
}

// ---------- report ----------

const lines = [
  "# Import report — mof1.network WordPress export",
  "",
  `Imported ${written} interviews (volumes 1–${written}). Everything below is a`,
  "**best guess that needs a human pass** — edit via Pages CMS or the YAML directly.",
  "",
  "- **Discipline** was inferred from answer text (score 0 = pure default).",
  "- **Bio** is stubbed from the maker's Q1/Q2 answers.",
  "- **Gallery captions** are all placeholders (`Work by <name>`).",
  "- **Social links**: bare @handles were assumed to be Instagram unless the answer named a platform. The raw answer is preserved in the `note` field.",
  "- No audio existed on the old site; add `type: audio` answers whenever you record new ones.",
  "",
  "| Vol | Maker | Discipline (guess) | Bio stub | Flags |",
  "| --- | --- | --- | --- | --- |",
  ...report.map(
    (r) =>
      `| ${r.volume} | [${r.name}](interviews/${r.slug}.yaml) | ${r.discipline}${r.score === 0 ? " ⚠️" : ""} | ${r.bio.replace(/\|/g, "\\|").slice(0, 80)} | ${r.flags.join("; ").replace(/\|/g, "\\|") || "—"} |`
  ),
  "",
];
writeFileSync(path.join(ROOT, "content", "import-report.md"), lines.join("\n"));
console.log(`\n${written} interviews written; report at content/import-report.md`);
