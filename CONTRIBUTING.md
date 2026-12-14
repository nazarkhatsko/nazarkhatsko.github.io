# Contributing

This is a single-owner repository. Changes go straight to `main`; no branches or pull requests.
Every push to `main` is deployed to GitHub Pages, so `main` must always build.

## Workflow

1. Make one logical change (a post, a fix, a dependency bump — not all three at once).
2. Run `npm run check` and `npm run build`. Both must pass.
3. Commit using the format below, then push to `main`.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/). A `commit-msg` hook in `.githooks/` rejects anything else; `npm install` enables it.

```
<type>(<optional scope>): <subject>

<optional body: what changed and why>

<optional trailers>
```

### Types

| Type | Use for |
|---|---|
| `feat` | New feature or page section |
| `fix` | Bug fix, broken link or layout |
| `content` | Posts, projects, bio and other site text |
| `perf` | Performance improvement |
| `refactor` | Code change with no visible effect |
| `style` | Code formatting only (whitespace, ordering) |
| `docs` | README, CONTRIBUTING, comments |
| `build` | Dependencies, Astro or TypeScript config |
| `ci` | GitHub Actions workflows |
| `chore` | Anything else: tooling, `.gitignore`, repo housekeeping |
| `revert` | Reverting an earlier commit |

### Scopes

Optional, lowercase, one word: `post`, `project`, `layout`, `styles`, `deps`, `deploy`, `skill`.

### Rules

- Subject: imperative mood ("add", not "added"), lowercase start, no trailing period.
- Header (type, scope and subject together): 72 characters at most.
- Body: wrap at 72 characters, explain *why* when it is not obvious.
- Breaking change: `!` after the type or scope (`feat!: ...`) plus a `BREAKING CHANGE:` trailer.
- English only.

### Examples

```
content(post): add "Building Slova" post
fix(layout): stop project cards overflowing on narrow screens
build(deps): update astro to 7.6.0
ci: cache npm dependencies in deploy workflow
```
