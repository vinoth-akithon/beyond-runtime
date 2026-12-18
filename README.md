# Beyond Runtime

**Engineering What’s Next.**

A creator-led technology publication and engineering notebook built with Next.js App Router. The visual system follows the supplied Beyond Runtime Concept A brand board: deep navy, electric blue / violet accents, Sora typography, and a boundary-inspired editorial treatment.

> Current articles and projects are explicitly marked as sample/demo material. No personal biography, public profile URLs, project accomplishments, subscriber count, or live integrations are fabricated.

## Architecture

- **Next.js 16 App Router + React 19 + TypeScript strict mode** — server-rendered pages, static article/project detail routes, and server-side form adapters.
- **Tailwind CSS v4** — installed and configured as the utility layer; the brand system and editorial layouts are implemented in `app/globals.css` with reusable semantic classes.
- **MDX** — article prose is isolated in `content/articles/*.mdx` and compiled on the server with `next-mdx-remote`; headings are slugged and fenced code is syntax highlighted.
- **Structured JSON content** — article metadata is in `content/articles/index.json`; project briefs are in `content/projects/index.json`.
- **Reusable presentation** — shared navigation, footer, cards, SVG artwork, forms, article reader, and project detail templates live in `app/components/`.
- **Central configuration** — name, tagline, palette, site URL, socials, email, and nav are in `lib/site.ts`.
- **Local brand files** — `public/brand/` contains crops of the exact selected Concept A mark/wordmark from the supplied brand-board image plus a dark-background 1200×630 social preview image. `public/images/beyond-runtime-hero.webp` is the optimized WebP hero background supplied for the homepage. It sits behind the copy on small screens rather than becoming a second content row. Article/project illustrations are topic-specific local SVGs. No external image URL is required. See the asset note below.

## Run locally

Requires Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For a production check:

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

The development server binds to `0.0.0.0` for preview/container use.

## Add an article

1. Add an entry to `content/articles/index.json` with a unique `slug`, title, excerpt, category, tags, estimated `readingTime`, `status`, and one of the current `artwork` variants (`agents`, `mcp`, `systems`, `research`).
2. Create `content/articles/<slug>.mdx`. Use `##` / `###` headings for the generated table of contents and fenced code blocks for highlighted examples.
3. Keep new drafts at `"status": "sample"`. Set `"status": "published"` and a real ISO `publishedAt` date only when the article is actually ready and published. `featured: true` opts it into the homepage feature list.
4. Article routes, search, category filters, related notes, sitemap entries, and structured metadata are generated from the index.

## Add a project

Add a JSON object to `content/projects/index.json` with its slug, title, brief, problem, approach, architecture entries, tags/stack, and artwork (`trace`, `atlas`, or `lab`). New or illustrative entries should keep `"sample": true` and use a clear `status` such as `Concept demo` or `Exploration`. Add `repositoryUrl` / `demoUrl` only when real links exist; absent links are not rendered as dead buttons.

## Environment variables

Copy `.env.example` to `.env.local` when configuring a real deployment. All values are optional during development.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Confirmed canonical origin, e.g. `https://your-real-domain`. Enables canonical URLs, sitemap locations, and social-card images. No production domain is hardcoded. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact email. Omitted from the UI when blank. |
| `NEXT_PUBLIC_YOUTUBE_URL` | Configurable YouTube profile link. Omitted when blank. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Configurable LinkedIn profile link. Omitted when blank. |
| `NEXT_PUBLIC_GITHUB_URL` | Configurable GitHub profile link. Omitted when blank. |
| `NEWSLETTER_WEBHOOK_URL` | Optional server-side POST endpoint for newsletter signups. Payload: `{ email, source: "beyond-runtime" }`. |
| `NEWSLETTER_API_KEY` | Optional Bearer token sent only from the server to the configured newsletter webhook. |
| `CONTACT_WEBHOOK_URL` | Optional server-side POST endpoint for contact submissions. Payload: `{ name, email, message, source: "beyond-runtime" }`. |
| `CONTACT_API_KEY` | Optional Bearer token sent only from the server to the configured contact webhook. |

### Integrations and privacy

No address or message is persisted by this application. With no webhook configured, the API returns an explicit “not configured; not saved/sent” error. When a server-side webhook is configured, submissions are forwarded server-to-server, with a short timeout; secrets are never included in browser code. Configure provider-side rate limiting, abuse controls, retention, and privacy disclosures before public launch.

## Brand asset note

The repository did not contain separate SVG/PNG logo exports. The files in `public/brand/` are clean crops of the selected high-resolution Concept A mark and wordmark from the supplied reference board—not a redraw and not the entire board. They are local PNGs and render on the brand navy background. Replace them with the original vector/transparent logo exports if the designer supplies them, especially for print/high-density use.

## Validation

The project is configured for strict TypeScript, ESLint, an optimized production build, static article/project generation, sitemap/robots routes, and reduced-motion-aware CSS. Run the commands above after content or code changes.
