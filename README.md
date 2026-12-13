# The Sky Atlas: Mahipal Rajpurohit's portfolio

One continuous painterly sky where **scrolling is one day passing**: dawn (hero) → morning
(about) → noon (experience & lantern milestones) → afternoon (project archipelago) → golden
hour (paintings) → dusk (stories & blog) → night (contact, where the constellations turn into
PCB traces).

**The 3D is the stage; the HTML is the content.** Every word is in the DOM, so the site reads
fully with JavaScript or WebGL off. Recruiters get a fast path: the hero answers who, what and
where in 5 seconds, `/resume/` is plain ATS- and print-friendly HTML, and the **Résumé mode**
toggle turns all of the 3D off.

Live: https://daichiyuri.github.io/Portfolio/ · Preview: https://daichiyuri.github.io/Portfolio-preview/

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS v4 ·
shadcn/ui primitives (Radix, restyled) · three.js + react-three-fiber + drei +
@react-three/postprocessing · GSAP ScrollTrigger + Lenis · zustand · MDX
(next-mdx-remote-client, compiled at build time) · leva (dev only).

## Commands

```bash
npm install
npm run dev          # http://localhost:3000/Portfolio/   (add ?tune for the leva panel)
npm run verify       # lint (no warnings) + typecheck + WCAG contrast + static build
npm run serve        # serve out/ under /Portfolio like GitHub Pages (port 4173)
npm run shots -- x   # Playwright screenshots of every route, 1440 + 390, + each time of day
npm run a11y         # axe-core audit of every route (needs `npm run serve`)
npm run images       # optimise art + media originals into public/ (WebP)
npm run hero         # re-render the static painted hero from the 3D scene (needs serve)
npm run og           # re-render Open Graph cards for every page
```

`?sky=high|mid|low` pins the 3D quality tier (handy for testing).

## Adding content

All content lives in `content/`. Presentation lives in `src/`. Search for `TODO(mahi)`
to find every placeholder that is still visible on the site.

### A painting

1. Drop the original (JPG or PNG, any size) into `content/art/originals/`. Originals are not deployed.
2. Add an entry to `content/art/manifest.json`:
   ```json
   {
     "id": "my-new-piece",
     "source": "my-new-piece.jpg",
     "title": "Morning over the ghats",
     "titleIsPlaceholder": false,
     "year": 2026,
     "medium": "Gouache on paper",
     "alt": "Describe what the painting shows, for people who can't see it.",
     "pinterestUrl": "https://in.pinterest.com/pin/…",
     "featured": false
   }
   ```
   Add `"label": "Fan art"` where it applies. `featured: true` shows the piece on the home
   page and in the 3D cliff gallery; four is the sweet spot.
3. Run `npm run images`. This writes `public/art/<id>.webp` and `<id>-sm.webp` and fills in `file`, `thumb`, `width` and `height`.

### A story (Pulps)

Create `content/pulps/<slug>.mdx`. The URL becomes `/pulps/<slug>/`.

```mdx
---
title: The Title
summary: One line that makes people want to read it.
genre: Sky fantasy
date: 2026-12-24
cover: /media/my-cover.webp      # optional; put the original in content/media/ and run npm run images
coverAlt: What the cover shows.
---

Your story. Use `---` on its own line for a scene break.
```

Reading time and the progress bar are automatic. Delete `content/pulps/the-lantern-keeper.mdx`
(the sample) once you have your own.

### A blog post

The same format as a story, in `content/blog/<slug>.mdx`. Optional extras: `youtube: <video id>`
plus `<YouTube id="…" title="…" />` in the body (it loads only when clicked).

### A project

Create `content/projects/<slug>.mdx`:

```mdx
---
title: Project name
context: Where / what (e.g. "Citi Hackathon 2026")
year: "2026"
kind: hackathon          # work | hackathon | research | academic
award: Winner            # optional
order: 3                 # position in lists (1 = first)
summary: One sentence for cards, the résumé and link previews.
tags: [Java, Spring Boot]
links:
  repo: https://github.com/…
  demo: https://…
cover: /media/screenshot.webp
coverAlt: What the screenshot shows.
---

- Bullet points become the résumé bullets (the first three).
```

A new islet appears in the 3D archipelago automatically. Run `npm run og` to give the new
page its link-preview card.

### Milestones, experience, profile and skills

`content/milestones.ts` (the lantern path; the 3D lantern count follows it),
`content/experience.ts` (roles, education, hackathons) and `content/profile.ts`
(headline, links, about text, skills).

### Résumé PDF

Put the file at `public/resume/Mahipal_Rajpurohit_Resume.pdf`. The **Download PDF** button
on `/resume/` appears automatically once the file exists at build time.

## How it fits together

```
content/                 facts: MDX + TS data + art manifest (zod-validated at build)
src/app/                 routes (static export); /blogs and /blog/mastering-backend redirect
src/components/sections  the seven times of day, as semantic HTML
src/components/three     the sky world (lazy chunk): sky dome, clouds, islands, grass,
                         lanterns, archipelago, gallery cliff, library, constellations,
                         camera rig, Kuwahara post effect, quality tiers
src/lib/scroll.ts        the one scroll source: Lenis → ScrollTrigger → `day` (store + --day)
src/lib/phases.ts        time-of-day palettes: CSS tokens, 3D sky and the contrast check
```

**Painterly pipeline.** There is a single post-processing pass, a 4-sector Kuwahara filter
(radius 3 on the high tier, 2 on mid). Objects use toon shading with a 4-step gradient map
and inverted-hull outlines. The sky dome and clouds use brush-stroke fbm noise, and the grass
is GPU-instanced with a wind vertex shader. The paper grain is a CSS overlay, so it also
covers the HTML.

**Performance.** The canvas loads only after `load` and an idle callback, so the hero HTML
and the painted still are the LCP. DPR is clamped to [1, 1.5]. drei `PerformanceMonitor`
steps high → mid → low; low, reduced motion, résumé mode and no-WebGL2 all show the static
painted hero.

## Deploying

`.github/workflows/deploy.yml` builds on pushes to `main` and deploys `out/` to GitHub Pages.
The base path comes from the repo (`/Portfolio` or `/Portfolio-preview`), so one workflow
serves both. To update the preview, run `./scripts/push-preview.sh`. It pushes the current
commit as a single, history-less snapshot.

Analytics: GA4 loads after the page is idle, on the production site only.

## License

MIT for the code. The paintings, stories and other personal content are © Mahipal Rajpurohit.
