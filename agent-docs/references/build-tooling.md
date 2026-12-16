# Build Tooling

## Overview

| Layer | Tool | Config |
|-------|------|--------|
| Library packages | Rslib | Each package has `rslib.build.ts`, which calls `@tooling/rslib-config` |
| Monorepo orchestration | Turborepo | `turbo.json` task graph |
| Sample apps | Rsbuild | Each app has `rsbuild.*.ts` files, which call `@tooling/rsbuild-config` |

## Owned Configs (`tooling/`)

The repo owns its build, TypeScript and Browserslist configs, as private workspace packages under `tooling/`. Do NOT use the `@workleap/*` config packages of `workleap/wl-web-configs` in `packages/` or `samples/`.

| Package | Exports | Used by |
|---------|---------|---------|
| `@tooling/typescript-config` | `base.json` | Every `tsconfig.json` and `tsconfig.build.json` (`"extends": "@tooling/typescript-config/base.json"`) |
| `@tooling/rslib-config` | `defineBuildConfig({ react })` | `rslib.build.ts` of every package |
| `@tooling/rsbuild-config` | `defineDevConfig`, `defineBuildConfig`, `defineStorybookConfig` | `rsbuild.*.ts` of the samples |
| `@tooling/browserslist-config` | The browser targets | `.browserslistrc` of the sample applications (`extends @tooling/browserslist-config`) |

- A project references them as `workspace:*` devDependencies.
- They are never published and have no build step: `exports` points to the source.
- Each one only has the options the repo uses. Add an option when a project needs one.

## Turborepo Task Graph

- `transit` (`dependsOn: ["^transit"]`, no outputs) chains every workspace dependency, so a change to a dependency invalidates the cache of the tasks that depend on it.
- `typecheck`, `test` and `build-isolated` depend on `transit`. Do NOT remove that dependency: a change to a workspace dependency (e.g., `@tooling/rsbuild-config` or a `@squide/*` package) would restore stale results from the cache.
- `build` depends on `^build`; `dev` is uncached and persistent.

See `turbo.json` for the full graph.

## Linting and Formatting

Linting uses [oxlint](https://oxc.rs/docs/guide/usage/linter) (type-aware through `oxlint-tsgolint`) and formatting uses [oxfmt](https://oxc.rs/docs/guide/usage/formatter), each from a single root config: `oxlint.config.ts` and `oxfmt.config.ts`. Packages and samples have no lint config of their own. Both run as root Turborepo tasks (`//#oxlint`, `//#oxfmt:check`). See [ODR-0011](../odr/0011-oxlint-and-oxfmt.md).

## Relevant Files

- `turbo.json` — task definitions and caching. `globalPassThroughEnv` passes `USERNAME` through Turborepo's strict env mode. Do NOT remove it: a user-level `.npmrc` that references `${USERNAME}` makes every pnpm process spawned by turbo warn `Failed to replace env in config`.

---
*See [ARCHITECTURE.md](../ARCHITECTURE.md) for full context.*
