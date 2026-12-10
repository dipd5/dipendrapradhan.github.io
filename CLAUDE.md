# Dipendra Pradhan — personal site

Astro 7 + React islands + framer-motion, deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`. Live at https://dipendrapradhan.space.

Most requests in this repo are **"add this photo"** or **"add this story"**. Follow the recipes below exactly.

## Local tools

Node is not installed system-wide. Use the copy in the parent folder:

```sh
export PATH=/Users/dipendrapradhan2026/Website/.tools/node/bin:$PATH
npm run build      # must pass before committing
npm run dev        # http://localhost:4321
```

If `.tools/node` is missing, ask the user before downloading Node again.

## Add a photograph (Visuals tab)

1. Copy the image into `images/` (repo root, not `public/`). Keep the original filename or use
   `YYYY-MM-DD-short-name.jpg`. If the long edge is over 2400px, shrink it first:
   `sips -Z 2400 images/<file>` (keeps the repo small; Astro still makes responsive WebP versions).
2. Look at the photo, then add an entry to **`src/content/visuals.json`**:
   ```json
   { "file": "IMG_8123.jpeg", "title": "Rain on the Wires", "date": "2026-12-10",
     "alt": "Raindrops hanging from electric wires" }
   ```
   - `file` must match the filename exactly. Everything else is optional.
   - `date`: take it from EXIF (`mdls -raw -name kMDItemContentCreationDate images/<file>`) unless the user gives one.
     The grid shows newest first.
   - `alt`: one factual sentence describing the picture. It is only read by screen readers —
     **nothing is ever written on or under the photographs.**
   - `title`: private label for your own reference; not shown on the site.
3. A photo with no entry still appears.

## Add a story (Stories tab)

Create `src/content/stories/<slug>.md` — the filename becomes the URL `/stories/<slug>/`.

```md
---
title: "A Walk After Rain"
description: "One sentence shown under the title in the list."
pubDate: 2026-12-10
cover: /story-images/a-walk-after-rain.jpg   # optional; small image beside the title in the list. Defaults to the first image in the body
draft: false             # optional; true hides it
---

Story text in Markdown. Blank line between paragraphs.

![Alt text](/story-images/a-walk-after-rain.jpg)
```

- Story images go in `public/story-images/` (shrink with `sips -Z 2000` first).
- Nepali stories are detected from a Devanagari title (`lang: ne` to force it). Keep the user's text exactly as given — fix nothing but obvious stray characters, and say what you changed.

## Publish

```sh
npm run build && git add -A && git commit -m "Add <thing>" && git push
```

Only commit/push when the user asks. GitHub Actions deploys in ~1–2 minutes.

## Where things live

| What | File |
|---|---|
| Name, bio line, email, tabs | `src/lib/site.ts` |
| Colours, type, spacing | `src/styles/global.css` (`:root`) |
| Visuals tab (site root `/`) + Nepali headline | `src/pages/index.astro` |
| Stories tab + Nepali headline | `src/pages/stories/index.astro` |
| About tab text | `src/pages/about.astro` |
| Photo viewer | `src/components/react/Lightbox.tsx` |

## Design rules (the user's choices — keep them)

- Exactly three tabs: **Visuals** (at `/`), **Stories**, **About**. No home/landing page.
- A quiet, VSCO-style photo profile: name + one-line bio at the top, then tabs.
- Muted warm palette: background `#10100f`, text `#f0ede5`, muted `#a39c90`, gold accent `#d7b46a` used sparingly.
- Serif voice (Iowan Old Style / Palatino; Noto Serif Devanagari for Nepali), small letter-spaced sans for tabs and dates.
- Nepali headlines are the page titles: Visuals = **हिँड्दै जाँदा**, Stories = **आकाशमुनिका कथाहरू**.
- **No captions or text on photographs. No stats, counters, numbering, badges or other infographics.**
- Motion stays subtle (fade-up on scroll via `.reveal`, framer-motion in the viewer/tab underline). Respect reduced motion.
