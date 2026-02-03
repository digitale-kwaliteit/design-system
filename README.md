# Government-grade Design System (MVP)

[![Build Status](https://img.shields.io/badge/build-pending-lightgrey)](https://github.com/digitale-kwaliteit/design-system/actions)
[![License](https://img.shields.io/badge/license-TBD-lightgrey)](LICENSE)
[![Storybook](https://img.shields.io/badge/docs-storybook-blue)](design-system/index.html)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG%202.2-AA-green)](https://www.w3.org/TR/WCAG22/)

Monorepo voor een WCAG 2.2 AA / EN 301 549 compliant design system gericht op Nederlandse (semi-)overheden.

## Packages

- `@gov-ds/tokens` — tokens (bron van waarheid)
- `@gov-ds/css` — vanilla CSS + HTML patterns
- `@gov-ds/react` — React + TypeScript wrappers
- `@gov-ds/storybook` — documentatie + Secure UI Patterns

## Scripts

- `pnpm build`
- `pnpm lint`
- `pnpm format`
- `pnpm typecheck`
- `pnpm storybook`

## Quality Gate (A11y)

Elke push/PR draait automatisch de Storybook test‑runner met axe (WCAG regressie‑check).
Workflow: `.github/workflows/a11y.yml`.

## Setup notes

- `pnpm` is not available in this environment by default.
- `corepack pnpm` failed due to blocked network access to the npm registry.
- Install `pnpm` locally (or allow registry access) before running `pnpm i`, `pnpm build`, and `pnpm storybook`.
- Storybook build requires `@storybook/react`. Dit is toegevoegd aan `packages/storybook/package.json`; run `pnpm i` om de dependency te installeren.
