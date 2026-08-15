# The Maker's Dozen

Tasty bite-sized interviews with creatives, served fresh daily. The same
thirteen questions, a brand-new maker every day.

Built with Next.js (App Router, static generation). Content is plain YAML
in the repo — no database, no CMS server.

## Develop

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build (all pages statically generated)
```

## How content works

- **One YAML file per interview** in `content/interviews/<slug>.yaml`.
  See `ramona-vega.yaml` for a fully-featured example (gallery, audio,
  every answer type).
- **The 13 questions** live once in `content/questions.ts` — interviews
  only store answers plus a per-answer presentation `type`:

  | type | renders as |
  | --- | --- |
  | `text` | standard "bite" with numbered badge |
  | `moment` | full-bleed color section (`style: script` or `headline`) |
  | `audio` | voice answer (`variant: dark` full-bleed or `light` inline) |
  | `menu` | the Q7 "final meal" ticket |
  | `lightning` | Q10/Q11 shouted one-liners (consecutive ones group into the green section) |
  | `social` | Q13 "where to find them" links |

- Portraits go in `public/images/`, audio in `public/audio/`, and the
  newest `volume` automatically becomes the featured "fresh today"
  interview on the landing page.
- `**bold**` is supported in bios, text answers, captions, and menu items.

## Editing UI (Pages CMS — free)

`.pages.yml` describes the content model for [Pages CMS](https://pagescms.org):

1. Push this repo to GitHub.
2. Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and
   grant it access to the repo.
3. Edit interviews in a friendly form UI — every save is a commit, which
   triggers a fresh deploy.

## Deploy (Vercel — free Hobby tier)

1. Push to GitHub.
2. [vercel.com/new](https://vercel.com/new) → import the repo → deploy
   (defaults are correct; it's a plain Next.js app).
3. Add a custom domain under Project → Settings → Domains when ready.

## Brand assets

`lib/assets.ts` is the single map of asset paths. Originals live in the
brand folder (Illustrator SVG exports). Pure-vector files ship as SVG;
texture-heavy illustrations (whose grain effects embed multi-MB rasters)
ship as **@2x PNG renders** sized for their display slot — re-render from
the originals (e.g. `qlmanage -t -s <2x-max-dimension>`) if a slot's
display size grows. `Logo-Full.svg` (~19 MB) is intentionally not used
on the site.

## Newsletter (Buttondown)

Signups go to the `mof1podcast` Buttondown account (endpoint configured
in `lib/site.ts`). With JS, the form submits through `/api/subscribe`
(a same-origin proxy that reads Buttondown's real response); when
Buttondown wants more than a bare POST — spam challenge, duplicate — or
when JS is off, the form falls back to a classic POST to Buttondown's
own hosted flow.

## Feeds & sharing

- RSS at `/feed.xml`, sitemap at `/sitemap.xml`, robots at `/robots.txt`.
- Per-interview Open Graph images are generated at build time
  (`app/interviews/[slug]/opengraph-image.tsx`) with brand fonts fetched
  from Google Fonts during the build.
- Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://makersdozen.com`) in Vercel
  once the domain exists so feeds/OG URLs use it; until then the Vercel
  production URL is used.

## Still placeholder

- **Portraits/audio**: seed interviews use styled placeholders; drop real
  files in `public/images/` / `public/audio/` and reference them from the
  YAML.
