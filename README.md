# Kadeeja KA — Architect · Portfolio website

An interactive digital continuation of the architectural portfolio. Next.js 15 (App Router) · React 19 · TypeScript · structured CSS · SVG animation. No runtime image optimiser or database is required — the site is fully static and deploys anywhere.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start    # production check
```
Requires Node 18.18+ (tested on Node 22).

## Deploy (Vercel — recommended)

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project**, import the repo, keep the defaults (framework: Next.js), and deploy.
3. Optional: set an environment variable `NEXT_PUBLIC_SITE_URL` to your final domain (e.g. `https://kadeejaka.com`) so the sitemap and social-share metadata use the right address.

Other hosts (Netlify, Cloudflare Pages, any Node host): `npm run build` then `npm start`.

## Where things live

| What | Where |
|---|---|
| Projects (titles, facts, descriptions, image order, concept stages) | `content/projects.ts` |
| Profile, experience, skills, software, contact details, LinkedIn | `content/site.ts` |
| Project images | `public/projects/<project-slug>/` |
| Portrait on About | `public/about/portrait.webp` |
| CV | `public/cv/Kadeeja-KA-CV.pdf` (+ `.docx`) |
| Colours, type, spacing | top of `app/globals.css` (`:root` tokens) |
| Favicon | `app/icon.svg` |

## Updating content

**Edit a project fact or description** — open `content/projects.ts`, change the text, save. Facts are plain `{label, value}` pairs.

**Add an image to an existing project**
```bash
python3 scripts/add-images.py <slug> <file-stem> /path/to/image.jpg
# e.g. python3 scripts/add-images.py skywave 06-night-view ~/Desktop/night.jpg
```
(needs `pip install pillow`). It creates the optimised WebP sizes and registers the image. Then add `{ stem: "06-night-view", caption: "…", span: 6 }` to a `gallery` block in `content/projects.ts`. `span` is the column width out of 12 (4, 5, 6, 7, 8 or 12).

**Add a new project** — copy one object in the `PROJECTS` array, give it a new `slug`, `number`, categories and blocks; add its images with `add-images.py`. It appears in Selected Works, gets its own page and appears in the sitemap automatically.

**Show your role on a project** — add `role: { lines: ["…"] }` to the project. Projects without a `role` simply don't show that block.

**Replace the CV** — overwrite `public/cv/Kadeeja-KA-CV.pdf` (keep the filename), and optionally the `.docx`. The Download and Preview buttons pick it up automatically.

**Change contact details / LinkedIn** — `content/site.ts` (`PROFILE`).

**Rebuild all images from the portfolio PDF** (only if you re-export the PDF) — `python3 scripts/build-images.py --pdf portfolio.pdf` (needs poppler `pdftoppm`).

## Concept-evolution animations

`ConceptEvolution` reveals the **original portfolio diagrams** stage by stage (nothing is redrawn). Each project's stages are defined in `content/projects.ts` as rectangles of the source drawing (`rect: [x, y, width, height]` as fractions of the image). Aestra uses `FloorStack`, which stacks the original axonometric floor plans. Animations start when scrolled into view, can be replayed/stepped, and show every stage at once when the visitor has *reduce motion* enabled.

## Accessibility & performance

Semantic landmarks, skip link, keyboard-operable menu / filters / lightbox / CV preview, visible focus, `aria-current` navigation, alt text on every image, `prefers-reduced-motion` support. Images are WebP at 640 / 1280 / full width with `srcset`, lazy-loaded below the fold, with explicit dimensions to avoid layout shift.
