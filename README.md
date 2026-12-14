# nazarkhatsko.github.io

Personal site of Nazar Khatsko: a short bio, projects and posts.
Built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Getting started

Requires Node.js 22.23.4 or newer (`.nvmrc` pins 24).

```bash
npm install
npm run dev       # http://localhost:4321
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local dev server with live reload |
| `npm run check` | Type-checks `.astro` and `.ts` files |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves the built `dist/` locally |

## Editing content

| What | Where |
|---|---|
| Name, role, bio, location, links | `src/data/site.json` |
| Projects (one Markdown file per project → `/projects/<file-name>/`) | `src/content/projects/*.md` |
| Posts (one Markdown file per post → `/posts/<file-name>/`) | `src/content/posts/*.md` |
| Colors, fonts, spacing | `src/styles/global.css` (variables at the top) |

The fields of posts and projects are validated in `src/content.config.ts`, so a typo fails the build instead of breaking a page.

### New post

See [`.claude/skills/new-post/SKILL.md`](.claude/skills/new-post/SKILL.md). In Claude Code, just ask to write a new post, or run `/new-post`.

### New project

```markdown
---
title: "My app"
summary: "One sentence shown on the card and under the title."
tags: ["Swift", "macOS"]
repo: "https://github.com/nazarkhatsko/my-app"
website: "https://example.com"   # optional
order: 2                          # lower comes first on the home page
image:                            # optional, one screenshot
  src: "/images/my-app.jpg"       # a file in public/ or a full URL
  alt: "Main window of My app"
---

A short description in Markdown.
```

Set `draft: true` on a post or project to hide it from the built site; drafts still show in `npm run dev`.

## Project structure

```
src/
├── components/        Header, Footer, ProjectCard, PostList
├── content/           Markdown for posts and projects
├── content.config.ts  Schemas for posts and projects
├── data/              Profile data (site.json) and its types (site.ts)
├── layouts/           Base page layout with <head> and meta tags
├── lib/               Content queries and date formatting
├── pages/             Routes: home, posts, project pages, 404
└── styles/            Global styles and design tokens
```

## Contributing

Commit straight to `main` using Conventional Commits; a `commit-msg` hook enforces the format.
See [CONTRIBUTING.md](CONTRIBUTING.md).

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: type-check, build, publish to GitHub Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Custom domain

1. Add `public/CNAME` containing only your domain (e.g. `example.com`).
2. Set `site` in `astro.config.mjs` to `https://example.com`.
3. Point DNS at GitHub Pages and enter the domain in **Settings → Pages → Custom domain**.
