# CLAUDE.md

Personal site built with Astro (static output), deployed to GitHub Pages on every push to `main`.

@CONTRIBUTING.md

## Commands

- `npm run dev` — dev server at http://localhost:4321
- `npm run check` — type-check
- `npm run build` — build into `dist/`

## Where things live

| What | Where |
|---|---|
| Name, role, bio, location, links | `src/data/site.json` (types in `site.ts`) |
| Projects → `/projects/<file-name>/` | `src/content/projects/*.md` |
| Posts → `/posts/<file-name>/` | `src/content/posts/*.md` |
| Frontmatter schemas | `src/content.config.ts` |
| Colors, fonts, spacing | `src/styles/global.css` (variables at the top) |
| Content queries, date formatting | `src/lib/` |
| Deploy workflow | `.github/workflows/deploy.yml` |

Project frontmatter: `title`, `summary`, `tags`, `repo`, optional `website`, `order` (lower first), optional `image` (`src` in `public/` or a URL, plus `alt`), `draft`.

## Custom domain

Add `public/CNAME` with the domain, set `site` in `astro.config.mjs`, then set DNS and the domain in repo Settings → Pages.

## For Claude

- Commit directly to `main`; do not create branches.
- Follow the commit format above exactly; the `commit-msg` hook will reject anything else.
- Before committing, run `npm run check` and `npm run build`.
- All code, comments, content and commit messages are in English.
- To write a post, use the `new-post` skill.
