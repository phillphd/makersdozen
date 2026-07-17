import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import type { Accent, Interview, InterviewMeta } from "./types";

export const ACCENT_HEX: Record<Accent, string> = {
  blue: "#01a6c4",
  purple: "#b380b9",
  green: "#19be55",
  gold: "#e7b031",
};

export const ACCENT_CYCLE: Accent[] = ["blue", "purple", "green", "gold"];

const CONTENT_DIR = path.join(process.cwd(), "content", "interviews");

const TILTS = ["-1deg", "0.8deg", "-0.6deg", "1deg", "-0.8deg", "0.7deg", "-1deg", "0.9deg"];

function derive(interview: Interview): InterviewMeta {
  const date = new Date(`${interview.date}T00:00:00`);
  return {
    ...interview,
    initials: interview.name
      .split(/\s+/)
      .map((w) => w[0])
      .join(""),
    hasAudio: interview.answers.some((a) => a.type === "audio"),
    tilt: TILTS[interview.volume % TILTS.length],
    volumeLabel: String(interview.volume).padStart(3, "0"),
    dateLong: date
      .toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
      .toUpperCase(),
    dateShort: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  };
}

export function getAllInterviews(): InterviewMeta[] {
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, f), "utf8");
      const data = YAML.parse(raw) as Interview;
      if (!data.slug) data.slug = f.replace(/\.ya?ml$/, "");
      return derive(data);
    })
    .sort((a, b) => b.volume - a.volume);
}

export function getInterview(slug: string): InterviewMeta | undefined {
  return getAllInterviews().find((i) => i.slug === slug);
}

/** Newest interview — featured as "fresh today" on the landing page. */
export function getFeatured(): InterviewMeta {
  return getAllInterviews()[0];
}
