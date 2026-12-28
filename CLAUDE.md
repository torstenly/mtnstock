# Mtn Stock website

Static website built with **Astro 7** + **Tailwind CSS 4**. It builds to plain HTML/CSS
files in `dist/` that are uploaded to **GoDaddy shared hosting** (no Node server needed).

## Commands

Requires Node.js 22.23+ (`brew install node`).

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `npm install`     | Install dependencies (first time only)                    |
| `npm run dev`     | Local dev server at http://localhost:4321 with live reload |
| `npm run build`   | Build the production site into `dist/`                    |
| `npm run preview` | Serve the built `dist/` folder locally to double-check it |
| `npm run check`   | Type-check `.astro` files and content frontmatter         |

## Project layout

```
astro.config.mjs          Astro config — output: 'static', Tailwind via Vite plugin
src/config.ts             Site name, tagline, email, header/footer nav links
src/content.config.ts     Schema (allowed frontmatter fields) for the Projects collection
src/content/projects/     ← one .md file per project
src/layouts/BaseLayout.astro   <html>/<head>, fonts, header + footer wrapper
src/components/           Header, Footer, ProjectCard, FormattedDate
src/pages/                Each file = one URL (see below)
src/styles/global.css     Tailwind import, theme colors/fonts, custom utility classes
public/                   Copied as-is into dist/ (favicon, images, .htaccess, robots.txt)
```

## Adding a project (Markdown)

Create a new file in `src/content/projects/`, e.g. `src/content/projects/new-barn.md`.
The file name becomes the URL: `/projects/new-barn/`.

```md
---
title: New Barn
description: One-sentence summary shown on cards and in search results.
date: 2026-12-10
tags: [construction]          # optional
image: /images/new-barn.jpg   # optional — put the file in public/images/
draft: false                  # optional — true hides it from the site
---

Your content in normal Markdown.
```

`title`, `description` and `date` are required; the build fails with a clear error if one
is missing or mis-typed. To add new frontmatter fields, edit the `zod` schema in
`src/content.config.ts`. Projects are listed newest-first on `/projects/`, and the 3
newest appear on the homepage.

## Adding a page

Every `.astro` (or `.md`) file in `src/pages/` becomes a route:

- `src/pages/contact.astro` → `/contact/`
- `src/pages/services/index.astro` → `/services/`

Start from this template so the page gets the shared header, footer and `<head>`:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="Contact" description="How to reach us.">
  <section class="container-page py-20">
    <h1 class="text-4xl font-extrabold tracking-tight">Contact</h1>
    <div class="prose prose-stone mt-8">
      <p>Long-form text inside `prose` gets typographic styling automatically.</p>
    </div>
  </section>
</BaseLayout>
```

Then add it to the navigation in `src/config.ts` (`NAV_LINKS`) — the header and footer
both read from that list.

Adding another Markdown collection (e.g. `posts`): add a `defineCollection` to
`src/content.config.ts`, create `src/content/posts/`, and copy
`src/pages/projects/index.astro` + `[...slug].astro` into `src/pages/posts/`, changing
`'projects'` to `'posts'`.

## Editing styles

- **Most styling** is Tailwind utility classes directly in the `.astro` markup.
- **Brand colors & font**: edit the `@theme` block in `src/styles/global.css`. The
  `--color-brand-*` scale powers every `bg-brand-*`, `text-brand-*`, etc. The Inter font is
  loaded from Google Fonts in `BaseLayout.astro`.
- **Shared classes** (`container-page`, `btn-primary`, `btn-ghost`) are declared with
  `@utility` in `global.css`. Tailwind v4 note: use `@utility`, not `@layer components`,
  for any class you want to `@apply` elsewhere.
- **Markdown typography** comes from `@tailwindcss/typography` (`prose` classes).
- There is no `tailwind.config.js` — Tailwind v4 is configured entirely in CSS.

## Deploying to GoDaddy

1. Set `site` in `astro.config.mjs` to the real domain.
2. `npm run build`
3. Upload the **contents** of `dist/` (not the folder itself) to `public_html/` using
   GoDaddy's File Manager or an FTP client (e.g. FileZilla). Make sure hidden files are
   shown so `.htaccess` is uploaded too.
4. When re-deploying, delete old files from `public_html/` first if pages were removed.

Notes: `build.format: 'directory'` emits `about/index.html` style files so clean URLs
work on Apache without rewrite rules. `public/.htaccess` sets the 404 page, compression,
caching, and has a commented-out HTTPS redirect.

## Conventions for Claude

- Keep the site fully static: no SSR adapters, no `output: 'server'`, no API routes.
- Use internal links with trailing slashes (`/about/`) to match the directory build format.
- Prefer Tailwind classes over new CSS; add reusable patterns as `@utility` in `global.css`.
- Run `npm run build` after changes to confirm the site still builds.
