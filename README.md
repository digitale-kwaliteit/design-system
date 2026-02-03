# Government-grade Design System (MVP)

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

## Setup notes

- `pnpm` is not available in this environment by default.
- `corepack pnpm` failed due to blocked network access to the npm registry.
- Install `pnpm` locally (or allow registry access) before running `pnpm i`, `pnpm build`, and `pnpm storybook`.
- Storybook build requires `@storybook/react`. Dit is toegevoegd aan `packages/storybook/package.json`; run `pnpm i` om de dependency te installeren.
