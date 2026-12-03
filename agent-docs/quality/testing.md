# Testing & Validation

## How to Validate Changes

Never declare a change complete without passing all three steps in order:

1. **Lint** — `pnpm lint` (runs oxlint, oxfmt check, typecheck, and syncpack in parallel)
2. **Test** — `pnpm test` (runs Vitest across all packages)
3. **Browser validation** — validate sample apps in a real browser (see below)

Lint and test passing is necessary but NOT sufficient — changes that affect routes, navigation, data fetching, or module registration MUST be browser-validated. A build-only check will miss rendering failures.

For a failing package, run its tests directly for clearer output:

```bash
pnpm turbo run test --filter=@squide/core
```

## Browser Validation

Use **agent-browser** (see `.claude/skills/agent-browser/`, linked there by `pnpm install`) to validate sample apps. It is installed as a workspace devDependency. A build alone is not sufficient — you must start the dev server and verify pages in a real browser.

### Endpoints sample (local dev: `pnpm dev-endpoints`, CI: `pnpm serve-endpoints`)

1. Start the server in the background: `pnpm dev-endpoints` (for local validation) or `pnpm serve-endpoints` (for production-like validation, used by CI workflows)
2. The app listens on port **8080**. Wait for it to be ready: `curl --retry 30 --retry-delay 5 --retry-connrefused --silent --output /dev/null http://localhost:8080`
3. The app has a mock login page. Use username `temp` and password `temp` to authenticate.
4. Navigate to each page and verify it renders without errors:
   - `/` (Home page)
   - `/subscription`
   - `/federated-tabs`
   - `/federated-tabs/episodes`
   - `/federated-tabs/locations`
   - `/federated-tabs/failing` — expect an error boundary UI (this page intentionally throws)
5. Check console messages for errors (ignore warnings and network errors from fake APIs or MSW)
6. Stop the dev server when done: `kill $(lsof -t -i:8080) 2>/dev/null || true`

### Storybook sample (`pnpm dev-storybook`)

1. Start the dev server in the background: `pnpm dev-storybook`
2. The app listens on port **6006**. Wait for it to be ready: `curl --retry 30 --retry-delay 5 --retry-connrefused --silent --output /dev/null http://localhost:6006`
3. Navigate to http://localhost:6006 and verify it loads correctly
4. Click on at least 2 different stories and verify each renders without errors
5. Check console messages for errors (ignore warnings and known noise)
6. Stop the dev server when done: `kill $(lsof -t -i:6006) 2>/dev/null || true`

## Test Infrastructure

- **Vitest** — each package (except `@squide/fakes`, which has no tests) has its own `vitest.config.ts`
- Tests live in `packages/<name>/tests/` following `**/*.test.{ts,tsx}`
- `@vitejs/plugin-react` for React support in tests
- CI runs tests incrementally on PRs (only diverging packages) and fully on main

### React Compiler project

The packages with React hook or component tests (`firefly`, `react-router`, `launch-darkly`, `firefly-storybook`) run every test twice, as two Vitest projects: `default`, and `react-compiler`, which first compiles the source of every workspace package with SWC's React Compiler (`jsc.transform.reactCompiler`). The projects are defined once in `vitest.react-compiler.ts` at the root of the repository and referenced by `test.projects` in the package's `vitest.config.ts`. Squide is published uncompiled, but an application can compile it. Never remove the `react-compiler` project to make a test pass.

A package that gets its first hook or component test must reference the projects too. The hooks of `env-vars` are tested from `packages/firefly/tests`.

A test that fails only in `react-compiler` means the code breaks an assumption of the compiler. Three patterns found so far:

- **A getter that throws, read behind a guard inside an effect** (`runtime.mswState`, `runtime.featureFlagSetSnapshot`). The compiler reads the getter while rendering, ahead of the guard. Move the access into a plain function declared outside the hook.
- **Mutable state of the runtime in a dependency array** (`runtime.appRouterStore.state`). The compiler caches the array on the identity of `runtime` and never sees the change. Read the value from React state when it is already there (`useAppRouterState()`), otherwise subscribe with `useSyncExternalStore` ([ADR-0021](../adr/0021-use-sync-external-store.md)).
- **A hook that returns the result of a runtime call** (`runtime.getNavigationItems()`, `plugin.getVariables()`), when that result changes over time. The compiler caches the result on the identity of `runtime`. Add the `"use no memo"` directive to the hook. A result that never changes once available (`runtime.getPlugin()`, `plugin.getInstance()`) is safe to cache.

Run a single project with `pnpm vitest --config vitest.config.ts --no-watch --project react-compiler` from the package's folder.

---
*See [CLAUDE.md](../../CLAUDE.md) for navigation.*
