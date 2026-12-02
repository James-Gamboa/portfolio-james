# Feature: deps-upgrade-and-new-projects

## Objective
Land the open Dependabot major upgrades (React 19, Next 16, Tailwind 4, lucide-react 1.x) in one tested branch, fix what they break, and add two practice projects to the portfolio.

## Problem / Why
- Dependabot PRs #29 (Tailwind 4) and #32 (lucide 1.x) fail the build. #30 (Next 16) and #31 (React 19) were green alone, but #31 now conflicts after #28 was merged, and Dependabot did not rebase it.
- Testing all majors together gives one validated state instead of four partial ones.
- The user wants Costa Rica Landing and Agentic Design System in the portfolio.

## Scope
- Bump: react/react-dom ^19.3.1, next 16.4.6, tailwindcss ^4.3.5 (+ @tailwindcss/postcss), lucide-react ^1.83.0.
- Fix lucide v1: Github and Linkedin icons were removed (components/organisms/Footer/page.jsx, components/organisms/Hero/page.jsx).
- Migrate Tailwind v3 → v4 (postcss plugin, @tailwind directives, tailwind.config.js, tailwindcss-animate, custom screens, color tokens).
- Next 16: rename `middleware.js` → `proxy.js` (deprecated name), keep its tests passing.
- Add 2 projects (category `experiment`, practice, not client work) in both `portfolio.json` and `portfolio-es.json`, with screenshots in `public/img/projects/`.

## Constraints
- No visual regressions: same breakpoints, colors, fonts, animations.
- Projects are practice/design exercises, never presented as official or client work (Agentic demo uses Rockstar's Red Dead Redemption 2 branding).
- Images: WebP 1280×960 ≤150KB (README).
- Do not touch the user's other branches or worktrees.

## TDD
- Mode: strict (source: user global config). Runner: Vitest (`pnpm test`).

## Tasks
- [x] T1 Bump React 19 + Next 16; rename middleware → proxy; tests/build green.
- [x] T2 lucide-react 1.x: replace Github/Linkedin with inline brand SVG icons; build green.
- [x] T3 Tailwind 4 migration; build green; visual parity check.
- [x] T4 Add Costa Rica Landing + Agentic Design System projects (RED test first), with screenshots.
- [x] T5 Verify: `pnpm test`, `pnpm build`, audits; browser check of home (en/es), CV, projects.

## Acceptance criteria
- `pnpm test` and `pnpm build` pass; CI green on the PR.
- Home, resume/CV and projects render as before at 375/768/1280/1440.
- Both new projects appear in en and es with correct links:
  - https://costa-rica-landing-livid.vercel.app/
  - https://agentic-design-system-seven.vercel.app/es (en: /en confirmed 200)

## Progress / Evidence
- Screenshots ready (scratchpad): costa-rica-landing.webp 65.6KB, agentic-design-system.webp 51.2KB, 1280×960.
- #28 merged into main (e77f586).
- T1: next 16.4.6, react/react-dom 19.3.1; middleware.js -> proxy.js (export `proxy`), test renamed; removed `lenis` from serverExternalPackages (Turbopack warning on lenis.css). test 104 pass, build green.
- T2: lucide-react 1.83.0; local GithubIcon/LinkedinIcon in components/atoms/BrandIcons. Build green.
- T3: Tailwind 4.3.5 + @tailwindcss/postcss; theme moved to `@theme inline` in app/globals.css (same breakpoints, colors, fonts, radii); tw-animate-css replaces tailwindcss-animate; tailwind.config.js removed; `lib/motion/lines.test.js` reads breakpoints from globals.css. Fixed v4 line-height regression (leading-* + responsive text-*).
- T4: RED observed (10 failed in tests/practice-projects.test.js) before adding ids 42 and 43 in both locales; GREEN after.
- T5: install --frozen-lockfile, test (116), build, forbidden-files, audit:prod, audit:lockfile all pass; visual diff vs production shows only the intended differences (brand icons, 2 new cards).

## Next step
Open PR from chore/deps-upgrade-and-new-projects.
