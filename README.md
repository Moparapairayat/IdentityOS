# IdentityOS

**One Identity. Unlimited Trust.**

IdentityOS is a private, owner-operated personal digital identity platform. It is a modular monolith built with Next.js App Router, PostgreSQL/Neon, Prisma, and Better Auth. It is not a multi-user product: organizations receive only permissioned access links; they never create accounts.

## Phase 0A scope

- App Router with explicit `(admin)`, `(auth)`, and `(access)` route groups.
- Server-side owner guard and a request-level optimistic session gate.
- Better Auth + Prisma foundation with a database-level singleton `Identity` record.
- Responsive application shell, light/dark/system themes, accessible component primitives, and all product-module route boundaries.
- Strict TypeScript, ESLint, Prettier, Husky/lint-staged, Vitest, and Playwright foundations.

## Local setup

1. Install Node.js 22.14+ and pnpm 10.18+.
2. Copy `.env.example` to `.env` and provide a Neon connection and Better Auth secret.
3. Install and generate Prisma client: `pnpm install && pnpm db:generate`.
4. Create the initial migration: `pnpm db:migrate`.
5. Start the workspace: `pnpm dev`.

Public registration is deliberately disabled. Provision the sole owner through the deployment-only owner provisioning workflow introduced with production onboarding; no organization or secondary user may be created through the application.

## Quality commands

`pnpm typecheck` · `pnpm lint` · `pnpm format:check` · `pnpm test` · `pnpm test:e2e` · `pnpm build`

## Architecture

Feature code lives in `src/features/<feature>`. A feature owns its components, actions, hooks, schemas, types, and utilities as those responsibilities become necessary; route files stay deliberately thin and import feature-level entry components. Cross-cutting code belongs in `src/components`, `src/lib`, `src/providers`, `src/config`, `src/constants`, and `src/services`.

The `Identity` table is the system boundary that records the sole owner. Future write actions must validate the server session and constrain every query and mutation to that owner. Shared links are a separate access surface under `(access)` and must validate token, scope, expiry, revocation, and recipient requirements server-side before returning evidence.

## Module map

| Area         | Modules                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------- |
| Workspace    | Dashboard, Profile, Vault, Share Center                                                             |
| Evidence     | Academic, Transcript, Certificates, Research, Projects, Professional Profiles, Skills, Achievements |
| Presentation | Career, Resume, Portfolio, Analytics                                                                |
| Platform     | Settings, Access Portal, Authentication                                                             |

See [`src/features/README.md`](src/features/README.md) for ownership rules and module responsibilities.
