# CLAUDE.md

Personal site built with Astro (static output), deployed to GitHub Pages on every push to `main`.
Single-owner repo: all changes are made with Claude.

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
To write a post, use the `new-post` skill.

Custom domain: add `public/CNAME` with the domain, set `site` in `astro.config.mjs`, then set DNS and the domain in repo Settings → Pages.

## Workflow

- Commit directly to `main`; no branches or pull requests. `main` must always build.
- One logical change per commit (a post, a fix, a dependency bump — not all three at once).
- Before committing, run `npm run check` and `npm run build`; both must pass.
- After committing, push to `main`.
- All code, comments, content and commit messages are in English.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/), enforced by `.githooks/commit-msg` (enabled by `npm install`).

```
<type>(<optional scope>): <subject>

<optional body: what changed and why>

<optional trailers>
```

| Type | Use for |
|---|---|
| `feat` | New feature or page section |
| `fix` | Bug fix, broken link or layout |
| `content` | Posts, projects, bio and other site text |
| `perf` | Performance improvement |
| `refactor` | Code change with no visible effect |
| `style` | Code formatting only (whitespace, ordering) |
| `docs` | README, CLAUDE.md, comments |
| `build` | Dependencies, Astro or TypeScript config |
| `ci` | GitHub Actions workflows |
| `chore` | Anything else: tooling, `.gitignore`, repo housekeeping |
| `revert` | Reverting an earlier commit |

- Scope: optional, lowercase, one word — `post`, `project`, `layout`, `styles`, `deps`, `deploy`, `skill`.
- Subject: imperative mood ("add", not "added"), lowercase start, no trailing period.
- Header (type, scope and subject together): 72 characters at most.
- Body: wrap at 72 characters; explain *why* when it is not obvious.
- Breaking change: `!` after the type or scope (`feat!: ...`) plus a `BREAKING CHANGE:` trailer.

Examples:

```
content(post): add "Building Slova" post
fix(layout): stop project cards overflowing on narrow screens
build(deps): update astro to 7.6.0
ci: cache npm dependencies in deploy workflow
```
