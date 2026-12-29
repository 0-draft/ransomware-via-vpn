# Development

**English** | [日本語](development.ja.md)

Requires Node.js 24+ and pnpm 12.

```bash
pnpm install
pnpm dev                 # http://localhost:4321/ransomware-via-vpn/
pnpm build               # static site in dist/, OG images in dist/og/, then the Pagefind index in dist/pagefind/
pnpm preview             # serves dist/ under /ransomware-via-vpn/ like GitHub Pages
pnpm lint                # Biome
pnpm check               # astro check
pnpm test                # Vitest (data, geometry, interaction logic)
pnpm test:e2e            # Playwright + axe on desktop and mobile (run pnpm build first)
pnpm validate:data       # sources, references, EN/JA text checks
pnpm perf                # Lighthouse (mobile, median of 3) against budgets (run pnpm build first)
```

## Layout

| Path | Contents |
| --- | --- |
| `src/content/chapters/{en,ja}/` | Chapter text (MDX). English and Japanese share slugs, sections and figures. |
| `src/data/` | Statistics, vulnerabilities, cases, glossary, and `sources/*.json`, the bibliography every figure cites. |
| `src/lib/plan.ts` | Floor-plan geometry in two hand-placed layouts (desktop, phone). A unit test checks that the intruder route crosses walls only at doorways. |
| `src/components/` | The plan, the scrolly, the door schedule, the sandbox, and the figure/source primitives. |
| `research/` | Source research and the design decision behind the site. |

## CI and deployment

`.github/workflows/ci.yml` runs Biome, markdownlint, `astro check`, Vitest with coverage, the data validator, `pnpm audit`, dependency review on pull requests, the build, Playwright with axe in light and dark themes on desktop and mobile, an offline link check that also verifies `#fragments`, Lighthouse on five pages (performance ≥ 0.9, accessibility 1, CLS ≤ 0.05, a transfer budget per page), and actionlint + zizmor on the workflows. The Japanese font is subset at build time to the characters the site uses, one file per language and weight; the build fails if a page needs a glyph the subset lacks. CodeQL runs on every push and weekly. Dependabot proposes npm and Actions updates every Monday with a seven-day cooldown. `kev-drift.yml` compares the door schedule with the live KEV catalog every Monday and keeps one issue open when a listed row changed or new remote-access entries need research; rows are never added automatically. All actions are pinned by commit SHA. pnpm refuses any package release younger than two days (`minimumReleaseAge` in `pnpm-workspace.yaml`), and the Lighthouse job runs a pinned Chrome for Testing build.

A push to `main` deploys to GitHub Pages only after every check passes.
