# ODR-0013: Own the Build, TypeScript and Browserslist Configs

## Status

proposed

Supersedes the shared configuration part of [ODR-0002](./0002-rslib-for-library-builds.md). Rslib itself stays.

## Context

The packages and the samples took their TypeScript, Rslib, Rsbuild and Browserslist settings from four packages of [`workleap/wl-web-configs`](https://github.com/workleap/wl-web-configs): `@workleap/typescript-configs`, `@workleap/rslib-configs`, `@workleap/rsbuild-configs` and `@workleap/browserslist-config`. Those packages live outside the repo and change on their own release cadence, so a compiler option, a build setting or a browser target could change with a dependency update instead of a reviewed diff. They also expose many options the repo never used: the three TypeScript presets it extended resolved to the same options, and the 9 `rslib.build.ts` files only varied by `react: true`.

## Options Considered

1. **Keep the `@workleap/*` config packages** — Nothing to maintain here, but the settings stay outside the repo.
2. **Inline the configuration in every project** — No shared code, but the same settings would be repeated in 9 `rslib.build.ts` files, 13 Rsbuild config files and 34 `tsconfig` files.
3. **Private workspace packages under `tooling/`** — One copy of each configuration, in the repo, consumed like any other dependency. Same approach as `workleap/wl-app`.

## Decision

Option 3. Four private packages hold the configuration:

| Package | Content | Used by |
|---|---|---|
| `@tooling/typescript-config` | `base.json` | Every `tsconfig.json` and `tsconfig.build.json`, and the root `tsconfig.json` |
| `@tooling/rslib-config` | `defineBuildConfig` | The `rslib.build.ts` file of every package |
| `@tooling/rsbuild-config` | `defineDevConfig`, `defineBuildConfig`, `defineStorybookConfig` | The Rsbuild config files of the samples |
| `@tooling/browserslist-config` | The browser targets | The `.browserslistrc` file of the sample applications |

Each one only keeps the options the repo uses, and fixes everything else to the values the `@workleap/*` package produced. They are JIT packages ([ODR-0001](./0001-jit-packages-pattern.md)) without a build step: `exports` points to the source. Projects reference them as `workspace:*` devDependencies.

They are under `tooling/` instead of `packages/` because everything under `packages/` is published: `pnpm build-pkg`, `pnpm publish-pr-pkg` and the CI build step all select `./packages/*`.

Evidence: `tooling/*/package.json`, `tooling/typescript-config/base.json`, `packages/core/rslib.build.ts`, `samples/basic/host/rsbuild.build.ts`.

## Consequences

- Every compiler option, build setting and browser target is a reviewed diff in this repo.
- A new default of Rslib, Rsbuild or TypeScript that the `@workleap/*` packages would have adopted has to be adopted here.
- Adding an option to a `@tooling/*` package is fine when a project needs it. Do NOT port the unused options of the `@workleap/*` packages "for completeness".
- The user-facing documentation (`docs/`, `agent-skills/`) shows plain Rsbuild configs (`defineConfig` from `@rsbuild/core` with `@rsbuild/plugin-react`) instead of the `@workleap/*` config packages. The migration guides under `docs/updating/` still mention them, as a record of what a consumer had at the time.
- Do NOT reintroduce `@workleap/typescript-configs`, `@workleap/rslib-configs`, `@workleap/rsbuild-configs` or `@workleap/browserslist-config` in `packages/`, `samples/` or the user-facing documentation, even when Workleap guidance describes them as the default.
