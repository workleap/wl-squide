# @squide/firefly

## 20.1.12

### Patch Changes

- [#834](https://github.com/workleap/wl-squide/pull/834) [`d2d95b7`](https://github.com/workleap/wl-squide/commit/d2d95b735a71daa655bd6860f8610989de94ee88) Thanks [@claude](https://github.com/apps/claude)! - Updated the `workleap-squide` agent skill: added the override a React context and develop a module in isolation recipes, and set the `logLevel` option of `LogRocketLogger` in the logging example.

## 20.1.11

### Patch Changes

- [#832](https://github.com/workleap/wl-squide/pull/832) [`b07775a`](https://github.com/workleap/wl-squide/commit/b07775adc4edfd54a3f235f6eb30293ae73366e7) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated the `workleap-squide` agent skill: the host setup uses a plain Rsbuild configuration instead of the `@workleap/rsbuild-configs` and `@workleap/browserslist-config` packages, and the getting-started template, which no longer exists, is removed.

## 20.1.10

### Patch Changes

- [#830](https://github.com/workleap/wl-squide/pull/830) [`705632c`](https://github.com/workleap/wl-squide/commit/705632c5836c7daea9b45fb6f4c008f2403df414) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
  
  `@squide/firefly-storybook` now requires Storybook 11: the `storybook` and `@storybook/react` peer dependency ranges moved from `^10` to `^11.0.3`.
- Updated dependencies [[`705632c`](https://github.com/workleap/wl-squide/commit/705632c5836c7daea9b45fb6f4c008f2403df414)]:
  - @squide/msw@5.0.7

## 20.1.9

### Patch Changes

- [#828](https://github.com/workleap/wl-squide/pull/828) [`bf0c733`](https://github.com/workleap/wl-squide/commit/bf0c73306fa759f0c53cf09b1c27ba34b3d8b019) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`bf0c733`](https://github.com/workleap/wl-squide/commit/bf0c73306fa759f0c53cf09b1c27ba34b3d8b019)]:
  - @squide/msw@5.0.6
  - @squide/react-router@10.2.9

## 20.1.8

### Patch Changes

- [#820](https://github.com/workleap/wl-squide/pull/820) [`410c08e`](https://github.com/workleap/wl-squide/commit/410c08e09f22a0b4cb222d94c6d20b6068456b73) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`410c08e`](https://github.com/workleap/wl-squide/commit/410c08e09f22a0b4cb222d94c6d20b6068456b73)]:
  - @squide/launch-darkly@1.1.6
  - @squide/msw@5.0.5
  - @squide/react-router@10.2.8

## 20.1.7

### Patch Changes

- [#809](https://github.com/workleap/wl-squide/pull/809) [`3d3126b`](https://github.com/workleap/wl-squide/commit/3d3126b70f730f9a25613a561f8fa98f5dea67c4) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`3d3126b`](https://github.com/workleap/wl-squide/commit/3d3126b70f730f9a25613a561f8fa98f5dea67c4)]:
  - @squide/core@7.6.6
  - @squide/env-vars@1.4.29
  - @squide/launch-darkly@1.1.5
  - @squide/msw@5.0.4
  - @squide/react-router@10.2.7

## 20.1.6

### Patch Changes

- [#803](https://github.com/workleap/wl-squide/pull/803) [`2f95cdd`](https://github.com/workleap/wl-squide/commit/2f95cdd3723cbbafe3385ff5ff8b8714fa8a01e5) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The package is now published from the protected `npm-publish` GitHub environment with npm Trusted Publishing. The code of the package did not change.
- Updated dependencies [[`2f95cdd`](https://github.com/workleap/wl-squide/commit/2f95cdd3723cbbafe3385ff5ff8b8714fa8a01e5)]:
  - @squide/core@7.6.5
  - @squide/env-vars@1.4.28
  - @squide/launch-darkly@1.1.4
  - @squide/msw@5.0.3
  - @squide/react-router@10.2.6

## 20.1.5

### Patch Changes

- [#789](https://github.com/workleap/wl-squide/pull/789) [`af471d7`](https://github.com/workleap/wl-squide/commit/af471d7eefbaafaa81bec4c0b364456229c2d82d) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`af471d7`](https://github.com/workleap/wl-squide/commit/af471d7eefbaafaa81bec4c0b364456229c2d82d)]:
  - @squide/core@7.6.4
  - @squide/env-vars@1.4.27
  - @squide/launch-darkly@1.1.3
  - @squide/msw@5.0.2
  - @squide/react-router@10.2.5

## 20.1.4

### Patch Changes

- [#779](https://github.com/workleap/wl-squide/pull/779) [`2a8a13f`](https://github.com/workleap/wl-squide/commit/2a8a13f862c6229df0fcb0c77ec4e6d05c44d9c0) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The Honeycomb fetch request hook no longer logs the fetch request, which could include the request headers and body. The Honeycomb `data-fetch` span is now removed from the active spans when a protected data query returns a 401 or when an unmanaged error is reported. Previously, the span stayed active and every subsequent fetch request of the session was nested under the bootstrapping trace.

## 20.1.3

### Patch Changes

- [#762](https://github.com/workleap/wl-squide/pull/762) [`e5e03be`](https://github.com/workleap/wl-squide/commit/e5e03bebd4829c559128c539d7db6448f5bdc47e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.
- Updated dependencies [[`e5e03be`](https://github.com/workleap/wl-squide/commit/e5e03bebd4829c559128c539d7db6448f5bdc47e)]:
  - @squide/core@7.6.3
  - @squide/env-vars@1.4.26
  - @squide/launch-darkly@1.1.2
  - @squide/msw@5.0.1
  - @squide/react-router@10.2.4

## 20.1.2

### Patch Changes

- [#748](https://github.com/workleap/wl-squide/pull/748) [`620d2cf`](https://github.com/workleap/wl-squide/commit/620d2cf8bd041867c06b01627ed80fd61b53bc03) Thanks [@patricklafrance](https://github.com/patricklafrance)! - `initializeFirefly` and `bootstrap` now throw immediately when MSW is enabled and no `startMsw` function is provided, instead of failing later as an unhandled promise rejection. When the modules registration or the deferred registrations fail unexpectedly, the error is now logged, and the modules registration error is also passed to the `onError` handler.

- [#748](https://github.com/workleap/wl-squide/pull/748) [`620d2cf`](https://github.com/workleap/wl-squide/commit/620d2cf8bd041867c06b01627ed80fd61b53bc03) Thanks [@patricklafrance](https://github.com/patricklafrance)! - When MSW is enabled, navigating between sibling routes no longer erases the loader data of their parent route. The data strategy that waits for MSW now only resolves the routes that React Router asks to load.

## 20.1.1

### Patch Changes

- [#743](https://github.com/workleap/wl-squide/pull/743) [`10fd934`](https://github.com/workleap/wl-squide/commit/10fd9348f471fa34a61d81906246acfc05298aaa) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Declare `@types/react` as an optional peer dependency, so the React types in the package declarations resolve under installs that link packages from outside the project, such as pnpm's global virtual store.
- Updated dependencies [[`10fd934`](https://github.com/workleap/wl-squide/commit/10fd9348f471fa34a61d81906246acfc05298aaa)]:
  - @squide/core@7.6.2
  - @squide/react-router@10.2.3

## 20.1.0

### Minor Changes

- [#729](https://github.com/workleap/wl-squide/pull/729) [`e7ccb09`](https://github.com/workleap/wl-squide/commit/e7ccb09667cff5c1a87524bc68b681f7feaa2edd) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The `workleap-squide` agent skill is now shipped with the package. With pnpm `12.11` or later, run `pnpm approve` to link the skill into the project agent skill directories, such as `.claude/skills`. Install the skill either with pnpm or with `skills.sh`, not both.

## 20.0.0

### Major Changes

- [#725](https://github.com/workleap/wl-squide/pull/725) [`910ba4e`](https://github.com/workleap/wl-squide/commit/910ba4eae6a0375c29e5a8b89a8c74ba74fe0eee) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.
  
  - `@squide/firefly`, `@squide/msw`, `@squide/firefly-storybook` and `@squide/firefly-module-federation` now require `msw` `^3.0.3` as a peer dependency. With MSW 3, the `worker.start()` option `onUnhandledRequest` is renamed to `onUnhandledFrame`. Since `msw-storybook-addon` 2.x only supports MSW 2, `@squide/firefly-storybook` now requires `msw-storybook-addon` `^3.0.3`:
  
  ```ts
  await worker.start({
      onUnhandledFrame: "bypass"
  });
  ```
  
  - `@squide/firefly-rsbuild-configs` now uses `@workleap/rsbuild-configs` 5.x. When customizing HTTPS with `https: (defaults) => ({ ... })`, the `selfsignedOptions.days` option has been removed; use `selfsignedOptions.notAfterDate` instead. Self-signed certificates are now cached in `node_modules/.cache/basic-ssl`, so a new certificate is generated (and must be trusted again) on first run after upgrading.

### Patch Changes

- Updated dependencies [[`910ba4e`](https://github.com/workleap/wl-squide/commit/910ba4eae6a0375c29e5a8b89a8c74ba74fe0eee)]:
  - @squide/msw@5.0.0
  - @squide/core@7.6.1
  - @squide/env-vars@1.4.25
  - @squide/launch-darkly@1.1.1
  - @squide/react-router@10.2.2

## 19.4.0

### Minor Changes

- [#720](https://github.com/workleap/wl-squide/pull/720) [`b0ca452`](https://github.com/workleap/wl-squide/commit/b0ca452517090f7abf3dc567d6c060cfac3d87be) Thanks [@patricklafrance](https://github.com/patricklafrance)! - `useProtectedDataQueries` and `usePublicDataQueries` no longer throw `GlobalDataQueriesError` when a background refetch fails after the global data was fetched. The hooks keep returning the last successful data, and the next successful refetch clears the error. Previously, a transient failure, such as a refetch on reconnect while the network isn't usable yet, unmounted the application into the root error boundary.
  
  `GlobalDataQueriesError` is now only thrown, and `ProtectedDataFetchFailedEvent` / `PublicDataFetchFailedEvent` only dispatched, when a query fails without data: the initial fetch, or a fetch for a new query key. Edge cases:
  
  - A root error boundary that reloads the page on `GlobalDataQueriesError` no longer recovers from failed background refetches, because they no longer reach it.
  - A query with `initialData` no longer throws when its first fetch fails, since it already has data.
  - A `select` that throws after the data is ready is ignored.
  - To log background refetch errors, use TanStack Query's `QueryCache` `onError` callback.

## 19.3.0

### Minor Changes

- [#713](https://github.com/workleap/wl-squide/pull/713) [`469672b`](https://github.com/workleap/wl-squide/commit/469672b9cbaa0b7d8892ae30f4642986b70f6ca7) Thanks [@patricklafrance](https://github.com/patricklafrance)! - `useIsBootstrapping` now waits for the plugins implementing the new optional `Plugin` members (`isReady()`, `registerReadyListener()`, `removeReadyListener()`) to be ready, on the normal path and on the 401 path alike. The plugins are consulted once every other bootstrapping input is ready, so work a plugin starts from the bootstrapping route once the global data is fetched, such as the `i18nextPlugin` switching to the session's preferred language, holds the render as well. The `AppRouter` state gained an `arePluginsReady` flag set by a new `plugins-ready` action, mirrored to the `AppRouterStore` and dispatched on the event bus as `PluginsReadyEvent` (`"squide-plugins-ready"`). The Honeycomb bootstrapping span gained a matching `plugins-ready` event. A plugin implementing `isReady()` without `registerReadyListener()` and `removeReadyListener()` throws at bootstrapping, it could otherwise hold the render forever.
  
  There is no behavior change for an application whose plugins don't implement the surface: `arePluginsReady` is initially `true` and neither the action nor the event is dispatched.

- [#713](https://github.com/workleap/wl-squide/pull/713) [`469672b`](https://github.com/workleap/wl-squide/commit/469672b9cbaa0b7d8892ae30f4642986b70f6ca7) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Aligned the listener registration methods on the `register…Listener` / `remove…Listener` naming used by `ModuleManager`, `Runtime` and `i18nextPlugin`. The previous names are kept as deprecated aliases, the behavior is identical:
  
  - `MswState.addMswReadyListener` is deprecated in favor of `registerMswReadyListener`.
  - `FeatureFlagSetSnapshot.addSnapshotChangedListener` is deprecated in favor of `registerSnapshotChangedListener`.
  
  The event bus `addListener` / `removeListener` methods are unchanged.

### Patch Changes

- Updated dependencies [[`469672b`](https://github.com/workleap/wl-squide/commit/469672b9cbaa0b7d8892ae30f4642986b70f6ca7), [`469672b`](https://github.com/workleap/wl-squide/commit/469672b9cbaa0b7d8892ae30f4642986b70f6ca7)]:
  - @squide/core@7.6.0
  - @squide/msw@4.2.0
  - @squide/launch-darkly@1.1.0

## 19.2.1

### Patch Changes

- [#706](https://github.com/workleap/wl-squide/pull/706) [`d37944e`](https://github.com/workleap/wl-squide/commit/d37944e0a82a459196ee08fb7bdea1bcf153d84c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.
- Updated dependencies [[`d37944e`](https://github.com/workleap/wl-squide/commit/d37944e0a82a459196ee08fb7bdea1bcf153d84c)]:
  - @squide/core@7.5.1
  - @squide/env-vars@1.4.24
  - @squide/launch-darkly@1.0.17
  - @squide/msw@4.1.2
  - @squide/react-router@10.2.1

## 19.2.0

### Minor Changes

- [#697](https://github.com/workleap/wl-squide/pull/697) [`a66a04a`](https://github.com/workleap/wl-squide/commit/a66a04afe75b6c570b0205902eb08cf028cba96c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added `runtime.registerDeferredRegistrationScopeStartedListener(callback)` and `runtime.removeDeferredRegistrationScopeStartedListener(callback)`, the non plugin counterpart of `Plugin.onDeferredRegistrationScopeStarted`.

  ```ts
  const dispose = runtime.registerDeferredRegistrationScopeStartedListener(
    ({ operation }) => {
      // "register" for the initial run, "update" for every subsequent one.
      commandPaletteRegistry.clear();
    }
  );

  // When the listener is not needed anymore.
  dispose();
  ```

  Registration returns a disposer. `removeDeferredRegistrationScopeStartedListener` is there for consumers that prefer to hold onto the callback reference.

  ## Why

  A registry that modules fill from their deferred registration functions needs the same clear-and-replay treatment Squide already gives its navigation items, otherwise an entry registered behind a feature flag survives that flag being turned off for the rest of the session.

  `Plugin.onDeferredRegistrationScopeStarted` covers that when the registry lives in a plugin. It often doesn't — an application-side registration helper holds the same kind of per-run state and needs the same signal, without inventing a plugin to hold it.

  ## One mechanism, two entry points

  This is deliberately **not** a second way to do the same thing. The listener takes the same options, returns the same optional completion function, and is driven from the same `ModuleManager` scope bracket as the plugin hook, in the same place, under the same guarantees:

  - Notified on **both** the initial run and every update run, before any module's deferred registration function. Plugins are notified first, so a listener can read what a plugin just reset.
  - A returned completion function runs once the run has settled, before the runtime's scope is completed, and runs even when the run failed — partial commit, no rollback, the same semantics as the navigation items.
  - The listener and its completion function must be synchronous. Nothing awaits them.
  - An error thrown by either is logged and swallowed; one faulty listener never fails a run.
  - Listeners are notified in registration order.

  **Prefer the plugin hook when the registry lives in a plugin** — there is nothing to subscribe and nothing to dispose. Reach for a listener only when the state isn't owned by a plugin.

  The listeners are also reachable from the `RuntimeScope` instance that modules receive: observing the boundary is allowed, even though starting or completing a scope is not.

  ## Are you affected

  No. This release is purely additive; existing code is unaffected.

### Patch Changes

- Updated dependencies [[`a66a04a`](https://github.com/workleap/wl-squide/commit/a66a04afe75b6c570b0205902eb08cf028cba96c)]:
  - @squide/core@7.5.0
  - @squide/react-router@10.2.0

## 19.1.0

### Minor Changes

- [#693](https://github.com/workleap/wl-squide/pull/693) [`e658537`](https://github.com/workleap/wl-squide/commit/e6585374d2efbf593b6f0b859bad310e1700537c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Renamed the navigation item `$meta` option to `$context`, and the `meta` render prop to `context`.

  `$meta` was added in `@squide/firefly` 18.2.0 / `@squide/react-router` 9.1.0 ([#665](https://github.com/workleap/wl-squide/pull/665)) as the channel for values the code rendering the menu should _read_ rather than forward, as opposed to `$additionalProps`, which is spread onto the rendered component. Only the name changes, the behavior is identical:

  ```diff
  runtime.registerNavigationItem({
      $id: "about",
      $label: "About",
  -   $meta: {
  +   $context: {
          highlight: true
      },
      to: "/about"
  });
  ```

  ```diff
  -const renderItem: RenderItemFunction = ({ label, linkProps, additionalProps, meta }, key) => {
  +const renderItem: RenderItemFunction = ({ label, linkProps, additionalProps, context }, key) => {
      return (
  -       <li key={key} style={{ fontWeight: meta.highlight ? "bold" : "normal" }}>
  +       <li key={key} style={{ fontWeight: context.highlight ? "bold" : "normal" }}>
              <Link {...linkProps} {...additionalProps}>{label}</Link>
          </li>
      );
  };
  ```

  This should have been a major version, but `$meta` shipped on 2026-08-24 and no application has adopted it, so it goes out as a minor — the same call that was made in 6.3.0 for `$name` → `$id` ([#206](https://github.com/workleap/wl-squide/pull/206)). It lands just after the 10.0.0 major and is deliberately not folded into it: that release was already published, and holding the rename would only mean more consumers writing `$meta` first.

  **When migrating, check items that are not written as a fresh object literal.** A leftover `$meta` on a literal is a `TS2353` excess-property error and is caught at build time. On an item built through a variable or a helper — which is the usual shape for deferred registrations and conditional navigation — there is no error: the key is silently stripped and `context` is `{}`, so the item renders without its styling. Search for `$meta` rather than relying on the compiler.

  `$context` is per-item data for the layout. It is unrelated to the module registration context passed to a module's `register` function, and unrelated to React context.

### Patch Changes

- Updated dependencies [[`e658537`](https://github.com/workleap/wl-squide/commit/e6585374d2efbf593b6f0b859bad310e1700537c)]:
  - @squide/react-router@10.1.0

## 19.0.0

### Major Changes

- [#688](https://github.com/workleap/wl-squide/pull/688) [`cf88964`](https://github.com/workleap/wl-squide/commit/cf8896406ca59719b0343586569a842fcbc66112) Thanks [@patricklafrance](https://github.com/patricklafrance)! - `$priority` now orders navigation items at every depth, not only a menu's top-level items.

  **This is a breaking change.** A section's items were previously rendered in the order they appeared in its `children` array, whatever their `$priority`, and that was the documented contract: _"An item nested inside a section renders in the order it appears in that section's `children` array, and its `$priority` is ignored."_ They are now sorted the same way a menu's top-level items are.

  ## Are you affected

  Only if an item at depth 1 or deeper carries an explicit `$priority`. If no nested item has one, nothing changes: the comparator returns `0` for equal priorities and the sort is stable, so a section keeps its declaration order exactly.

  Reaching that state required one of:

  - the `sectionId` option, `registerNavigationItem({ …, $priority }, { sectionId })`
  - assigning a variable that carries a `$priority` into a `children` array
  - writing `$priority` directly in a `children` literal, which only became legal in `@squide/react-router@9.6.0`

  In all three cases the priority was previously accepted and ignored, so the new order is most likely the one that was being asked for. Check any menu where the three above apply before upgrading.

  ## Why

  `$priority` exists to resolve order at a composition point — somewhere items arrive from independent modules that cannot see each other, so no single author controls the array. The top level was the only such place when the prop was designed, which is why sorting stopped there.

  The `sectionId` option changed that. A module can nest an item into another module's section, so `children` became a composition point too. Modules register concurrently (`Promise.allSettled`) and deferred registrations run after data fetching, so those items are appended in whatever order their registrations complete — a function of network and data timing rather than authorship. There was no lever for it: array order was nobody's to set, and `$priority` was not consulted.

  ## Migration

  Nothing to do unless you have a nested `$priority` and want the old order.

  Set the priorities you want, at any depth. A missing priority defaults to `0`, so `$priority: -10` places an item behind its unprioritized siblings, and equal priorities keep declaration order.

  To keep a section in declaration order regardless, hand the hook a tree that carries no `$priority`. Pre-sorting the tree does **not** work — the hook sorts every array it receives, including the one you pass in, so your order is discarded and only ties survive:

  ```tsx
  // Does nothing. The hook re-sorts by $priority.
  const sorted = sortHowever(useNavigationItems());
  useRenderedNavigationItems(sorted, renderItem, renderSection);
  ```

  If you need an order that contradicts `$priority`, pass in a tree that carries none, or render the menu without this hook.

  Build that tree, do not edit the one you were given. `useNavigationItems` returns the registry's own objects and a section's `children` is the registry's own array, so deleting `$priority` in place strips it for every other consumer. A shallow copy leaves `children` shared by reference, so only the top level is actually stripped:

  ```tsx
  // The return type annotation is required: without it, this recursive helper reports TS7023.
  function withoutPriority(items: NavigationItem[]): NavigationItem[] {
    return items.map(
      ({ $priority, ...rest }) =>
        ("children" in rest && rest.children
          ? { ...rest, children: withoutPriority(rest.children) }
          : rest) as NavigationItem
    );
  }
  ```

  ## Also in this release

  `priority` on the render props is unchanged and still forwarded exactly as declared, `undefined` included, for what ordering does not cover: grouping, badging, or a comparator of your own. If you write one, default a missing priority — `(y.priority ?? 0) - (x.priority ?? 0)`.

  Internally the sort moved into the `renderItems` recursion, and each array is copied before sorting, since a section's `children` is the registry's own array handed over by reference.

### Patch Changes

- Updated dependencies [[`cf88964`](https://github.com/workleap/wl-squide/commit/cf8896406ca59719b0343586569a842fcbc66112)]:
  - @squide/react-router@10.0.0

## 18.7.0

### Minor Changes

- [#687](https://github.com/workleap/wl-squide/pull/687) [`b89b044`](https://github.com/workleap/wl-squide/commit/b89b044c5989ea4f16a8424a0886fdaf6181ce20) Thanks [@patricklafrance](https://github.com/patricklafrance)! - An item's `$priority` is now handed to the code rendering the menu, at every depth, and is declared on the item types themselves.

  ## Why

  `$priority` has always been consumed and then discarded. The hook sorted the array it received and stripped the property before recursing — `.map(({ $priority, ...itemProps }) => itemProps)`, with the comment "priority is intentionally omitted", from the first version of this package in May 2023 until the `$meta` channel replaced that strip with `stripMetadataProps`. The renderer was never given the value on purpose.

  That was a reasonable design while a section's `children` were always one array literal written by one author, in one place: the order was already fully under that author's control, so there was nothing for a priority to resolve. The root array is different — it is assembled from independent modules that cannot see each other, and a numeric priority is the only way to get a deterministic order there.

  The `sectionId` option changed that. A module can now nest an item into another module's section, which makes `children` a cross-module composition point too — the exact situation `$priority` exists for at the root. Modules register concurrently (`Promise.allSettled`), and deferred registrations run after data fetching, so the resulting order is not something any author controls. `$priority` was neither honored at that depth nor visible to the code rendering the menu, leaving no lever at all.

  ## What changes

  - `NavigationLinkRenderProps` and `NavigationSectionRenderProps` gain a `priority?: number`. It is the item's `$priority` exactly as declared, `undefined` included, so an unset priority can be told apart from an explicit `0`. Squide's own top-level sort still treats a missing priority as `0`.
  - `$priority` moves from `RootNavigationItem` onto `NavigationLink` and `NavigationSection`, so it is legal at any depth. Writing one inside a `children` literal used to be a `TS2353` excess-property error, even though the registry has always carried a nested item's `$priority` through verbatim.
  - `RootNavigationItem` becomes an alias of `NavigationItem`. Every signature naming it keeps working, and it still reads as "the root of a menu".

  ```tsx
  const renderLinkItem: RenderLinkItemFunction = (
    { label, linkProps, priority },
    key
  ) => {
    return (
      <li key={key} data-priority={priority}>
        <Link {...linkProps}>{label}</Link>
      </li>
    );
  };
  ```

  **Sorting is unchanged in this version.** `useRenderedNavigationItems` sorts the array it receives and renders a section's `children` in declaration order, as it always has. Having Squide sort at every depth ships separately, so that a behavior change is not bundled with an additive one.

  The documentation described `$priority` as scoped to top-level items and ignored elsewhere. That was accurate about the implementation and wrong about where the prop is heading, and has been corrected.

### Patch Changes

- Updated dependencies [[`b89b044`](https://github.com/workleap/wl-squide/commit/b89b044c5989ea4f16a8424a0886fdaf6181ce20)]:
  - @squide/react-router@9.6.0

## 18.6.0

### Minor Changes

- [#689](https://github.com/workleap/wl-squide/pull/689) [`779bb3f`](https://github.com/workleap/wl-squide/commit/779bb3f05b6b711ebb88f2f49d470109e93aa34b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fixed a navigation section index collision that could put a nested item in the wrong menu.

  The section index is keyed by a `menuId` and a section `$id` joined into one string. Both halves are consumer-provided, and they were joined with a `-`, which either half can contain. So `("analytics", "sidebar-performance")` and `("analytics-sidebar", "performance")` both produced `analytics-sidebar-performance` and shared one index entry.

  Three things followed from that:

  - An item registered with a `sectionId` could be nested under the colliding section, in a different menu.
  - Registering the second of two colliding sections threw `A navigation section index has already been registered for the menu`, even though the two are distinct.
  - Strict mode could report one missing section when two were missing, since both waited on the same key.

  The menu id is now length-prefixed rather than merely separated from the section id, so the split is unambiguous whatever the ids hold. Picking a separator that ids are unlikely to contain would only move the collision instead of removing it, since nothing constrains an id to exclude it.

  **The keys returned by `getPendingSectionIds` change format.** They have always been documented as an implementation detail, and `parseSectionIndexKey` is deprecated for exactly that reason. Nothing in the framework parses them. If you do, read the `menuId` and the `sectionId` off the items returned by `getPendingRegistrationsForSection` instead, where they are separate fields.

  `parseSectionIndexKey` follows the new format and now recovers the pair correctly for any ids, including ones containing a `-` or the separator itself, which it could not do before. It stays deprecated. Given a key in the old format, or any other string that does not hold the separator it uses, it returns an empty `menuId` and the whole input as the `sectionId` rather than a pair. Keys are produced by `getPendingSectionIds` and consumed within the same bootstrap, so a key outliving the version that made it is not a case that arises.

  Released as a minor rather than a patch. The identical fix shipped as a minor in `@squide/react-router@9.3.0` before being withdrawn by the `9.4.0` revert, and the `getPendingSectionIds` format change should not reach a consumer pinned to `~9.4.0` silently.

### Patch Changes

- Updated dependencies [[`779bb3f`](https://github.com/workleap/wl-squide/commit/779bb3f05b6b711ebb88f2f49d470109e93aa34b)]:
  - @squide/react-router@9.5.0

## 18.5.0

### Minor Changes

- [#678](https://github.com/workleap/wl-squide/pull/678) [`4d65ac0`](https://github.com/workleap/wl-squide/commit/4d65ac00c3094d9276c7c9f5914499863701032b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Reverts the registration reporting and navigation item correctness changes released in `@squide/firefly@18.4.0`, `@squide/react-router@9.3.0` and `@squide/core@7.2.0`.

  **The three fixes that release carried are withdrawn.** If you upgraded into `18.4.0` for one of them, it is going away again in this version. The changesets being undone are `brave-moons-argue`, `tidy-pandas-repeat` and `witty-carrots-jam`.

  The changes were shipped as a single bundle. One of them introduced defects in the navigation item registry that were not caught before release, and because the three were entangled in the same commit the whole bundle is coming out rather than a piece of it. The source of these packages is now identical to `@squide/firefly@18.3.0`, `@squide/react-router@9.2.0` and `@squide/core@7.1.1`.

  ## What is withdrawn

  - **Sections are no longer copied on the deferred path.** A module that registers the same section object on more than one deferred registration run will again accumulate children on it, rendering duplicate links after repeated feature flag flips. Mutating a section after registering it once again updates the live menu.
  - **The section index key returns to the `-` separator.** `menuId` and section `$id` are joined with `-` again, so `("analytics", "sidebar-performance")` and `("analytics-sidebar", "performance")` collide once more. A nested item can attach to the wrong menu's section, two distinct sections can throw `A navigation section index has already been registered for the menu`, and strict mode can report one missing section instead of two. The keys returned by `getPendingSectionIds` change content again — treat them as opaque. `parseSectionIndexKey` reverts to splitting on `-`, so it no longer round-trips a key back to its `menuId` and `sectionId`: a key built from ids that contain a `-` now yields more than two elements. It remains deprecated, and nothing in the framework calls it.
  - **Deferred registration update runs no longer report the real outcome of their registrations.** A buffered registration is again reported as `registered` before the replay happens, and the replay logs nothing, so a menu can silently lose a link while the console shows success.
  - **`useStrictRegistrationMode` no longer re-validates navigation items after a completed deferred registration update.** Validation runs only once, when the modules become ready. A section lost by an update run surfaces only after a page reload. Applications that started throwing in development on a feature flag flip will stop throwing and go back to failing silently.

  ## Removed API

  These were all added in the release being reverted and are removed again:

  - `NavigationItemRegistrationStatus` loses its `"buffered"` member.
  - `_validateRegistrations` loses its `includeRoutes` option.

  This is released as a minor rather than a major because narrowing `NavigationItemRegistrationStatus` is only breaking for a consumer that already adopted the member, and it was published less than two days before being withdrawn with no recorded downloads. If you are pinned to `18.4.0` and reference `"buffered"` or `includeRoutes`, remove those references when you upgrade.

  The section index key ambiguity is the one piece tracked for re-landing, and it will go in on its own rather than as part of a bundle.

### Patch Changes

- Updated dependencies [[`4d65ac0`](https://github.com/workleap/wl-squide/commit/4d65ac00c3094d9276c7c9f5914499863701032b)]:
  - @squide/core@7.3.0
  - @squide/react-router@9.4.0

## 18.4.0

### Minor Changes

- [#671](https://github.com/workleap/wl-squide/pull/671) [`fb2669e`](https://github.com/workleap/wl-squide/commit/fb2669e985e20d71363d50d6d703033afaf1c7a9) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Navigation sections registered by a deferred registration function are now copied by the registry, so registering the same object on more than one run no longer accumulates children.

  The registry attaches a nested item by pushing onto the `children` array of the section it indexes, and that section was the object the module passed in. A module holding its section at module scope and registering it again on every deferred registration update therefore grew that array by one item per run. A section holding a single link rendered three copies of it after two feature flag flips.

  You were affected if a module registers a navigation section from a deferred registration function and reuses the same object across runs. The fix is in the framework, no application change is required.

  Only sections on the deferred path are copied. Links are left alone, since nothing is ever attached to them, and the static registration phase runs once and cannot accumulate. The copy preserves property descriptors, so a section backed by a class instance keeps its prototype and a `$label` getter stays lazy. What changes observably is that mutating a section after registering it no longer updates the live menu on the deferred path.

- [#671](https://github.com/workleap/wl-squide/pull/671) [`fb2669e`](https://github.com/workleap/wl-squide/commit/fb2669e985e20d71363d50d6d703033afaf1c7a9) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fixed an ambiguity in the section index key that could attach a nested navigation item to the wrong section.

  A navigation section is indexed by its `menuId` and its `$id` joined together. They were joined with a `-`, so `("analytics", "sidebar-performance")` and `("analytics-sidebar", "performance")` produced the same key, and two distinct sections of two distinct menus shared a single index entry.

  You were affected if a `menuId` or a section `$id` contains a `-` and two such pairs concatenate to the same string. The symptoms were:

  - A nested navigation item registered with a `sectionId` was attached to the other menu's section.
  - Registering both sections threw `A navigation section index has already been registered for the menu` for two genuinely distinct sections.
  - Strict mode reported one missing section instead of two, and named only one of the two pairs.

  Keys are now joined with a separator that is not expected to appear in an id. `getPendingSectionIds` still returns these keys, but their content changed. Treat them as opaque, and read the `menuId` and the `sectionId` off the `PendingRegistrationItem` values returned by `getPendingRegistrationsForSection` to identify a section. `parseSectionIndexKey` round-trips correctly again but remains deprecated, the key format is not part of the public contract.

  The strict mode message that lists missing sections now says `navigation section` rather than `navigation item`. The number it reports has always been a count of missing sections, each of which can hold several pending registrations.

- [#671](https://github.com/workleap/wl-squide/pull/671) [`fb2669e`](https://github.com/workleap/wl-squide/commit/fb2669e985e20d71363d50d6d703033afaf1c7a9) Thanks [@patricklafrance](https://github.com/patricklafrance)! - A deferred registration update run now reports the real outcome of its registrations, and the navigation items are validated again once it completes.

  An update run buffers every registration and replays it when the run completes, but a buffered registration was reported as `registered` before the replay had happened. A nested item whose section was not re-registered by that run stayed pending, and the replay logged nothing at all, so a menu could silently lose a link while the console showed a green success.

  - `registerNavigationItem` now reports a buffered registration as `buffered`, and the replay reports whether each item ended up registered or pending. `NavigationItemRegistrationStatus` gained a `"buffered"` value.
  - `useStrictRegistrationMode` re-runs the navigation item validation after every completed deferred registration update, throwing in development and logging in production, exactly as it does once the modules are ready. Validation previously ran only once, so a section lost by an update run surfaced only after a page reload. `strictMode={false}` on `AppRouter` remains the opt-out.
  - `_validateRegistrations` accepts a new `includeRoutes` option. Routes are frozen after the initial registration phase and cannot become pending during an update run, so they are not re-validated.

  Applications that were silently losing navigation items on a feature flag flip will start throwing in development. That is the intended outcome, it surfaces misconfigurations that were previously invisible.

### Patch Changes

- Updated dependencies [[`fb2669e`](https://github.com/workleap/wl-squide/commit/fb2669e985e20d71363d50d6d703033afaf1c7a9), [`fb2669e`](https://github.com/workleap/wl-squide/commit/fb2669e985e20d71363d50d6d703033afaf1c7a9), [`fb2669e`](https://github.com/workleap/wl-squide/commit/fb2669e985e20d71363d50d6d703033afaf1c7a9)]:
  - @squide/react-router@9.3.0
  - @squide/core@7.2.0

## 18.3.0

### Minor Changes

- [#667](https://github.com/workleap/wl-squide/pull/667) [`aab452c`](https://github.com/workleap/wl-squide/commit/aab452c1fdf40799cfedcb72956a32cdf60c45cd) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Navigation item registration validation messages now report the actual menu id and section id of a pending registration. They were previously parsed back out of an internal index key by splitting on `-`, which produced incorrect names whenever a `menuId` or a section `$id` contained a dash.

  - `PendingRegistrationItem` is now exported. `PendingNavigationItemRegistrations` was typed as holding `RegistryItem` values while it actually holds `PendingRegistrationItem` values, which carry the `menuId` and `sectionId` a registration is waiting for.
  - `parseSectionIndexKey` is deprecated. A key cannot be parsed reliably, since a `-` in a `menuId` or in a section `$id` makes it ambiguous. Read the `menuId` and the `sectionId` off the `PendingRegistrationItem` values returned by `PendingNavigationItemRegistrations.getPendingRegistrationsForSection` rather than parsing a key returned by `getPendingSectionIds`. It is kept until the next major to avoid a breaking removal.

### Patch Changes

- [#667](https://github.com/workleap/wl-squide/pull/667) [`aab452c`](https://github.com/workleap/wl-squide/commit/aab452c1fdf40799cfedcb72956a32cdf60c45cd) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fixed a failed deferred registration scope completion leaving the runtime unable to update its deferred registrations. The active scope is now always released, so a subsequent feature flag or global data change is no longer rejected with `Cannot start a new deferred registration scope when there's already an active scope`. The error raised by the completion is still propagated.

- [#667](https://github.com/workleap/wl-squide/pull/667) [`aab452c`](https://github.com/workleap/wl-squide/commit/aab452c1fdf40799cfedcb72956a32cdf60c45cd) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fixed navigation item corruption on the deferred registrations update path.

  - A deferred nested navigation item registered while its section was missing stayed in the pending registrations index forever, and was replayed **in addition to** the item registered by the current run once the section came back. A navigation section gated by a feature flag therefore accumulated a duplicate of every nested item each time the flag was toggled off and on again. The same happened when a module's deferred registration function threw and then recovered on a later run.
  - Clearing the deferred navigation items deleted the section index entries of **every** menu rather than only those of the deferred items being cleared. A menu registering a static section with the same `$id` as another menu's deferred section lost its section index entry on the first update run, after which nested items registered under it silently went pending and the duplicated `$id` guard stopped throwing.
  - A deferred navigation section index entry orphaned by a failed registration is now cleared as well, instead of poisoning that menu and `$id` pair for the lifetime of the runtime.

  You were affected if your application registers nested navigation items under a navigation section that is registered by a deferred registration function, especially one gated by a feature flag.

- Updated dependencies [[`aab452c`](https://github.com/workleap/wl-squide/commit/aab452c1fdf40799cfedcb72956a32cdf60c45cd), [`aab452c`](https://github.com/workleap/wl-squide/commit/aab452c1fdf40799cfedcb72956a32cdf60c45cd), [`aab452c`](https://github.com/workleap/wl-squide/commit/aab452c1fdf40799cfedcb72956a32cdf60c45cd)]:
  - @squide/react-router@9.2.0

## 18.2.0

### Minor Changes

- [#665](https://github.com/workleap/wl-squide/pull/665) [`7925636`](https://github.com/workleap/wl-squide/commit/7925636fb6c2c448279dca87262c7f72bd9500cb) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added a `$meta` option to navigation items, separating metadata the rendering code reads from props it forwards.

  `$additionalProps` is spread onto the component that the layout renders, therefore every key must be a valid prop for that component. `$meta` is handed to the rendering code as `meta` and is never spread:

  ```tsx
  runtime.registerNavigationItem({
    $id: "about",
    $label: "About",
    $meta: {
      highlight: true,
    },
    to: "/about",
  });
  ```

  ```tsx
  const renderItem: RenderItemFunction = (item, key) => {
    if (!isNavigationLink(item)) {
      return null;
    }

    const { label, linkProps, additionalProps, meta } = item;

    return (
      <li key={key} style={{ fontWeight: meta.highlight ? "bold" : "normal" }}>
        <Link {...linkProps} {...additionalProps}>
          {label}
        </Link>
      </li>
    );
  };
  ```

  Previously, a value that the renderer had to read rather than forward had nowhere to go but `$additionalProps`, leaving each renderer to remember to destructure it out before spreading. A renderer that spread the whole bag emitted the value as an invalid DOM attribute, which React only warns about in development. `meta` defaults to an empty object, so it can be destructured without a guard.

  This is purely additive. Existing items keep working unchanged, and `$additionalProps` behaviour is untouched.

  `useRenderedNavigationItems` now also strips every `$` prefixed property generically before building `linkProps`, instead of omitting a fixed list of known properties. Adding a new framework property no longer risks leaking it onto the rendered element, and a `$priority` on a nested item is no longer forwarded.

### Patch Changes

- Updated dependencies [[`7925636`](https://github.com/workleap/wl-squide/commit/7925636fb6c2c448279dca87262c7f72bd9500cb)]:
  - @squide/react-router@9.1.0

## 18.1.0

### Minor Changes

- [#662](https://github.com/workleap/wl-squide/pull/662) [`10166dc`](https://github.com/workleap/wl-squide/commit/10166dc2d065cfbc807f1b22d8ef4e334d81811d) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added a new `@squide/firefly/testing` entry point exposing `createDeferredRegistrationsRunner`, a test-only utility executing deferred registration functions through the same sequence as a real application.

  A runner registers the provided modules, then replays their deferred registration functions for as many runs as a test requires:

  ```ts
  import { createDeferredRegistrationsRunner } from "@squide/firefly/testing";

  const runner = createDeferredRegistrationsRunner(runtime, [
    registerSection,
    registerNestedItem,
  ]);

  await runner.register({ isBillingEnabled: true });
  await runner.update({ isBillingEnabled: false });
  ```

  An update run is transactional and dispatches the `DeferredRegistrationsUpdateStartedEvent` and `DeferredRegistrationsUpdateCompletedEvent` events, matching what the `useDeferredRegistrations` hook does at runtime. This replaces the hand written harnesses that applications had to maintain to test a deferred registration update run.

## 18.0.0

### Major Changes

- [#639](https://github.com/workleap/wl-squide/pull/639) [`9ad83bb`](https://github.com/workleap/wl-squide/commit/9ad83bb34e71d64e76b7f2a390f4da3ef2ebcf87) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped the `react-router` peer dependency to `^8.2.0` (from `^7.15.0`). This is a breaking change — consuming applications must upgrade to React Router v8.

### Patch Changes

- Updated dependencies [[`9ad83bb`](https://github.com/workleap/wl-squide/commit/9ad83bb34e71d64e76b7f2a390f4da3ef2ebcf87), [`9ad83bb`](https://github.com/workleap/wl-squide/commit/9ad83bb34e71d64e76b7f2a390f4da3ef2ebcf87)]:
  - @squide/react-router@9.0.0
  - @squide/core@7.1.1
  - @squide/env-vars@1.4.23
  - @squide/launch-darkly@1.0.16
  - @squide/msw@4.1.1

## 17.2.0

### Minor Changes

- [#631](https://github.com/workleap/wl-squide/pull/631) [`9bbcd7e`](https://github.com/workleap/wl-squide/commit/9bbcd7e1597d0c473a1477f608e3596390553bb4) Thanks [@patricklafrance](https://github.com/patricklafrance)! - `registerRequestHandlers` now accepts a `prepend` option (mirroring `registerRoute`'s `hoist` flag). Prepended handlers are placed before the appended ones, with registration order preserved within each group.

  MSW evaluates handlers in registration order and a handler returning nothing falls through to the next matching handler, so `prepend` enables middleware-like fall-through handlers (artificial latency, request logging, chaos testing) that must run before the regular handlers — regardless of module registration timing:

  ```ts
  runtime.registerRequestHandlers([latencyRequestHandler], { prepend: true });
  ```

### Patch Changes

- Updated dependencies [[`9bbcd7e`](https://github.com/workleap/wl-squide/commit/9bbcd7e1597d0c473a1477f608e3596390553bb4)]:
  - @squide/msw@4.1.0

## 17.1.0

### Minor Changes

- [#616](https://github.com/workleap/wl-squide/pull/616) [`be245cd`](https://github.com/workleap/wl-squide/commit/be245cd2141e9dc59fb328052ccbb8cd93e4937e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added `runtime.getNavigationItemsByMenu()` plus the matching `useRuntimeNavigationItemsByMenu` (`@squide/react-router`) and `useNavigationItemsByMenu` (`@squide/firefly`) hooks. The new APIs return the full navigation registry as a `Map<string, NavigationItem[]>` grouped by menu id. The returned map is a fresh, mutation-safe copy and is reference-stable across calls/renders until the registry changes (registration, deferred completion, or clear).

### Patch Changes

- Updated dependencies [[`be245cd`](https://github.com/workleap/wl-squide/commit/be245cd2141e9dc59fb328052ccbb8cd93e4937e)]:
  - @squide/core@7.1.0
  - @squide/react-router@8.2.0

## 17.0.4

### Patch Changes

- [#608](https://github.com/workleap/wl-squide/pull/608) [`9161c5d`](https://github.com/workleap/wl-squide/commit/9161c5d9bbcaacd5a5b07aa676e2d0febb4b0520) Thanks [@alexasselin008](https://github.com/alexasselin008)! - Fixed `registerPublicRoute` to propagate the public visibility to nested children. Children with an explicit visibility option are preserved.

- Updated dependencies [[`9161c5d`](https://github.com/workleap/wl-squide/commit/9161c5d9bbcaacd5a5b07aa676e2d0febb4b0520)]:
  - @squide/react-router@8.1.22

## 17.0.3

### Patch Changes

- [#605](https://github.com/workleap/wl-squide/pull/605) [`096bbbf`](https://github.com/workleap/wl-squide/commit/096bbbfb2235c4e60349caa82efe740209989106) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies

## 17.0.2

### Patch Changes

- [#603](https://github.com/workleap/wl-squide/pull/603) [`1fb3adb`](https://github.com/workleap/wl-squide/commit/1fb3adb99bd9573b6029852887f440deb88ca6f2) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`1fb3adb`](https://github.com/workleap/wl-squide/commit/1fb3adb99bd9573b6029852887f440deb88ca6f2)]:
  - @squide/launch-darkly@1.0.15
  - @squide/react-router@8.1.21
  - @squide/env-vars@1.4.22
  - @squide/core@7.0.1
  - @squide/msw@4.0.20

## 17.0.1

### Patch Changes

- [#590](https://github.com/workleap/wl-squide/pull/590) [`3803da9`](https://github.com/workleap/wl-squide/commit/3803da93cd8195f61df11de8ff3a062f4fff6b1a) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

- Updated dependencies [[`3803da9`](https://github.com/workleap/wl-squide/commit/3803da93cd8195f61df11de8ff3a062f4fff6b1a)]:
  - @squide/launch-darkly@1.0.14
  - @squide/react-router@8.1.20

## 17.0.0

### Major Changes

- [#586](https://github.com/workleap/wl-squide/pull/586) [`f26a67f`](https://github.com/workleap/wl-squide/commit/f26a67f80984c50aaf9b3b550a8e1f25edcbb43e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added typed EventBus through module augmentation of EventMap.

### Patch Changes

- Updated dependencies [[`f26a67f`](https://github.com/workleap/wl-squide/commit/f26a67f80984c50aaf9b3b550a8e1f25edcbb43e)]:
  - @squide/core@7.0.0
  - @squide/env-vars@1.4.21
  - @squide/launch-darkly@1.0.13
  - @squide/msw@4.0.19
  - @squide/react-router@8.1.19

## 16.2.2

### Patch Changes

- [#575](https://github.com/workleap/wl-squide/pull/575) [`9c91bd4`](https://github.com/workleap/wl-squide/commit/9c91bd47c5357a2b15b1fb0e984f81687a3b8b53) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bump dependencies

- Updated dependencies [[`9c91bd4`](https://github.com/workleap/wl-squide/commit/9c91bd47c5357a2b15b1fb0e984f81687a3b8b53)]:
  - @squide/launch-darkly@1.0.11
  - @squide/react-router@8.1.18
  - @squide/env-vars@1.4.20
  - @squide/core@6.1.15
  - @squide/msw@4.0.18

## 16.2.1

### Patch Changes

- [#567](https://github.com/workleap/wl-squide/pull/567) [`5f16979`](https://github.com/workleap/wl-squide/commit/5f16979d9e922590fdca39be76e79dde54211efa) Thanks [@patricklafrance](https://github.com/patricklafrance)! - useDeferredRegistrations will now trigger a deferred registration update whenever the data object reference changes, even if no global data has been fetch or no feature flags changed.

## 16.2.0

### Minor Changes

- [#559](https://github.com/workleap/wl-squide/pull/559) [`33b1cd6`](https://github.com/workleap/wl-squide/commit/33b1cd639ef97e9d9fc892918ab6cbd08e6b91e9) Thanks [@patricklafrance](https://github.com/patricklafrance)! - React Router loaders execution is now delayed until MSW is ready.

## 16.1.12

### Patch Changes

- [#551](https://github.com/workleap/wl-squide/pull/551) [`0a1bbdd`](https://github.com/workleap/wl-squide/commit/0a1bbddc758dc805e980b224f2f7c73fbd69f84b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated workspace dependency specifiers to use ranged workspace versions in package.json files.

- Updated dependencies [[`0a1bbdd`](https://github.com/workleap/wl-squide/commit/0a1bbddc758dc805e980b224f2f7c73fbd69f84b)]:
  - @squide/launch-darkly@1.0.10
  - @squide/react-router@8.1.17
  - @squide/env-vars@1.4.19
  - @squide/msw@4.0.17

## 16.1.11

### Patch Changes

- [#518](https://github.com/workleap/wl-squide/pull/518) [`ebd4b88`](https://github.com/workleap/wl-squide/commit/ebd4b88b62e192c9d35dcb1ab640066d25a672a8) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

- Updated dependencies [[`ebd4b88`](https://github.com/workleap/wl-squide/commit/ebd4b88b62e192c9d35dcb1ab640066d25a672a8)]:
  - @squide/react-router@8.1.16

## 16.1.10

### Patch Changes

- [#493](https://github.com/workleap/wl-squide/pull/493) [`3689db0`](https://github.com/workleap/wl-squide/commit/3689db04642a919455d9f4703270c2d338c0c156) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`3689db0`](https://github.com/workleap/wl-squide/commit/3689db04642a919455d9f4703270c2d338c0c156)]:
  - @squide/launch-darkly@1.0.9
  - @squide/react-router@8.1.15
  - @squide/env-vars@1.4.18
  - @squide/core@6.1.14
  - @squide/msw@4.0.16

## 16.1.9

### Patch Changes

- [#491](https://github.com/workleap/wl-squide/pull/491) [`9d150ae`](https://github.com/workleap/wl-squide/commit/9d150aea6530e54912333da3b3985fefac7c2487) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

- Updated dependencies [[`9d150ae`](https://github.com/workleap/wl-squide/commit/9d150aea6530e54912333da3b3985fefac7c2487)]:
  - @squide/env-vars@1.4.17
  - @squide/launch-darkly@1.0.8
  - @squide/msw@4.0.15
  - @squide/react-router@8.1.14

## 16.1.8

### Patch Changes

- [#430](https://github.com/workleap/wl-squide/pull/430) [`cc3178b`](https://github.com/workleap/wl-squide/commit/cc3178b85212aba6570c42fb1bc7d552cc1fe998) Thanks [@github-actions](https://github.com/apps/github-actions)! - Updated dependencies to their latest versions.

- Updated dependencies [[`cc3178b`](https://github.com/workleap/wl-squide/commit/cc3178b85212aba6570c42fb1bc7d552cc1fe998)]:
  - @squide/core@6.1.13
  - @squide/env-vars@1.4.16
  - @squide/launch-darkly@1.0.7
  - @squide/msw@4.0.14
  - @squide/react-router@8.1.13

## 16.1.7

### Patch Changes

- [#392](https://github.com/workleap/wl-squide/pull/392) [`4001ae7`](https://github.com/workleap/wl-squide/commit/4001ae75f7aea8ee124ce831f69a1f55a342cef5) Thanks [@patricklafrance](https://github.com/patricklafrance)! - `initializeFireflyForStorybook` now accept a `useMsw` option to opt-out of MSW and will now render as expected if no local modules are provided.

- Updated dependencies [[`4001ae7`](https://github.com/workleap/wl-squide/commit/4001ae75f7aea8ee124ce831f69a1f55a342cef5)]:
  - @squide/core@6.1.12
  - @squide/env-vars@1.4.15
  - @squide/launch-darkly@1.0.6
  - @squide/msw@4.0.13
  - @squide/react-router@8.1.12

## 16.1.6

### Patch Changes

- [#373](https://github.com/workleap/wl-squide/pull/373) [`f9138cc`](https://github.com/workleap/wl-squide/commit/f9138cc4bd0a1d175ad4bd7e695d1edd7fbe4c1c) Thanks [@alexasselin008](https://github.com/alexasselin008)! - Bumped dependencies

- Updated dependencies [[`f9138cc`](https://github.com/workleap/wl-squide/commit/f9138cc4bd0a1d175ad4bd7e695d1edd7fbe4c1c), [`f9138cc`](https://github.com/workleap/wl-squide/commit/f9138cc4bd0a1d175ad4bd7e695d1edd7fbe4c1c)]:
  - @squide/launch-darkly@1.0.5
  - @squide/react-router@8.1.11
  - @squide/env-vars@1.4.14
  - @squide/core@6.1.11
  - @squide/msw@4.0.12

## 16.1.5

### Patch Changes

- [#369](https://github.com/workleap/wl-squide/pull/369) [`a7fc49e`](https://github.com/workleap/wl-squide/commit/a7fc49ed2b111189cc310100482c1fcf37cfad58) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`a7fc49e`](https://github.com/workleap/wl-squide/commit/a7fc49ed2b111189cc310100482c1fcf37cfad58)]:
  - @squide/launch-darkly@1.0.4
  - @squide/react-router@8.1.10
  - @squide/env-vars@1.4.13
  - @squide/core@6.1.10
  - @squide/msw@4.0.11

## 16.1.4

### Patch Changes

- [#365](https://github.com/workleap/wl-squide/pull/365) [`992dd28`](https://github.com/workleap/wl-squide/commit/992dd28ce8aa03559c556f24df4ebc9c3129c943) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added memoize to the plugin retrieval code.

- Updated dependencies [[`992dd28`](https://github.com/workleap/wl-squide/commit/992dd28ce8aa03559c556f24df4ebc9c3129c943)]:
  - @squide/core@6.1.9
  - @squide/env-vars@1.4.12
  - @squide/launch-darkly@1.0.3
  - @squide/msw@4.0.10
  - @squide/react-router@8.1.9

## 16.1.3

### Patch Changes

- [#363](https://github.com/workleap/wl-squide/pull/363) [`b114284`](https://github.com/workleap/wl-squide/commit/b114284529ff87e719d594d9612a52b1935a0bb2) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added a log when the application is initialized with the provided arguments.

## 16.1.2

### Patch Changes

- [#361](https://github.com/workleap/wl-squide/pull/361) [`0479f4b`](https://github.com/workleap/wl-squide/commit/0479f4bb0bf17282dbd19dba92b3ac097cf01614) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependency versions.

- Updated dependencies [[`0479f4b`](https://github.com/workleap/wl-squide/commit/0479f4bb0bf17282dbd19dba92b3ac097cf01614)]:
  - @squide/launch-darkly@1.0.2
  - @squide/react-router@8.1.8
  - @squide/env-vars@1.4.11
  - @squide/core@6.1.8
  - @squide/msw@4.0.9

## 16.1.1

### Patch Changes

- Updated dependencies [[`dbbead1`](https://github.com/workleap/wl-squide/commit/dbbead1573c115e553fabbe4fc8b61a9ff929d35)]:
  - @squide/launch-darkly@1.0.1

## 16.1.0

### Minor Changes

- [#352](https://github.com/workleap/wl-squide/pull/352) [`7bd7af5`](https://github.com/workleap/wl-squide/commit/7bd7af5a757912309704b9e93bf8ecf1388e6787) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added support for LaunchDarkly feature flags.

### Patch Changes

- Updated dependencies [[`7bd7af5`](https://github.com/workleap/wl-squide/commit/7bd7af5a757912309704b9e93bf8ecf1388e6787), [`7bd7af5`](https://github.com/workleap/wl-squide/commit/7bd7af5a757912309704b9e93bf8ecf1388e6787)]:
  - @squide/react-router@8.1.7
  - @squide/env-vars@1.4.10
  - @squide/core@6.1.7
  - @squide/msw@4.0.8
  - @squide/launch-darkly@1.0.0

## 16.0.3

### Patch Changes

- [#347](https://github.com/workleap/wl-squide/pull/347) [`6354489`](https://github.com/workleap/wl-squide/commit/6354489117e9826291da71f977daae55a5c5484a) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped package versions.

- Updated dependencies [[`6354489`](https://github.com/workleap/wl-squide/commit/6354489117e9826291da71f977daae55a5c5484a)]:
  - @squide/react-router@8.1.6
  - @squide/env-vars@1.4.9
  - @squide/core@6.1.6
  - @squide/msw@4.0.7

## 16.0.2

### Patch Changes

- [#345](https://github.com/workleap/wl-squide/pull/345) [`d05a890`](https://github.com/workleap/wl-squide/commit/d05a890517a1a9d9a0b4946690b36c14ea07aa49) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added a `strictMode` prop to the `AppRouter` component.

## 16.0.1

### Patch Changes

- [#342](https://github.com/workleap/wl-squide/pull/342) [`3be4070`](https://github.com/workleap/wl-squide/commit/3be4070d2d647804903b5cc01113e20d5d71cb11) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Minor fine tuning following v16 release.

- Updated dependencies [[`3be4070`](https://github.com/workleap/wl-squide/commit/3be4070d2d647804903b5cc01113e20d5d71cb11)]:
  - @squide/env-vars@1.4.8
  - @squide/core@6.1.5
  - @squide/msw@4.0.6
  - @squide/react-router@8.1.5

## 16.0.0

### Major Changes

- [#339](https://github.com/workleap/wl-squide/pull/339) [`de6b333`](https://github.com/workleap/wl-squide/commit/de6b3335f538252bac9545d82c8f1218612eb923) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Moved Module Federation features to a new `@squide/firefly-module-federation` package.

### Patch Changes

- Updated dependencies [[`de6b333`](https://github.com/workleap/wl-squide/commit/de6b3335f538252bac9545d82c8f1218612eb923)]:
  - @squide/react-router@8.1.4
  - @squide/core@6.1.4
  - @squide/msw@4.0.5

## 15.0.5

### Patch Changes

- [#332](https://github.com/workleap/wl-squide/pull/332) [`eb933a7`](https://github.com/workleap/wl-squide/commit/eb933a72514ff3e01f5d3dafa17556e1a07471f6) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumpbed dependencies

- Updated dependencies [[`eb933a7`](https://github.com/workleap/wl-squide/commit/eb933a72514ff3e01f5d3dafa17556e1a07471f6)]:
  - @squide/module-federation@7.0.4
  - @squide/react-router@8.1.3
  - @squide/core@6.1.3
  - @squide/msw@4.0.4

## 15.0.4

### Patch Changes

- [#330](https://github.com/workleap/wl-squide/pull/330) [`09ffa31`](https://github.com/workleap/wl-squide/commit/09ffa3167a82182e7f7793615402ce8b6702f77b) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Bump versions to test OIDC publishing

- Updated dependencies [[`09ffa31`](https://github.com/workleap/wl-squide/commit/09ffa3167a82182e7f7793615402ce8b6702f77b)]:
  - @squide/core@6.1.2
  - @squide/module-federation@7.0.3
  - @squide/msw@4.0.3
  - @squide/react-router@8.1.2

## 15.0.3

### Patch Changes

- [#327](https://github.com/workleap/wl-squide/pull/327) [`7f8ac52`](https://github.com/workleap/wl-squide/commit/7f8ac522e3ea9f6a9fdad12acd83e82c883f543c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Move "@workleap-telemetry/core" and "@workleap/logging" from peerDependencies to dependencies.

## 15.0.2

### Patch Changes

- [#325](https://github.com/workleap/wl-squide/pull/325) [`779e392`](https://github.com/workleap/wl-squide/commit/779e392619e24e0d875c1d375f90b7e783f3a86d) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Move `@workeap-telemetry/core` and `@workleap/logging` as a peerDependency of `@workleap/firefly`.

## 15.0.1

### Patch Changes

- [#323](https://github.com/workleap/wl-squide/pull/323) [`8388f6d`](https://github.com/workleap/wl-squide/commit/8388f6dc03e45a0823da8d29fc73b7654c733db7) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added the honeycomb client to Squide runtime.

## 15.0.0

### Major Changes

- [#318](https://github.com/workleap/wl-squide/pull/318) [`6bf9a65`](https://github.com/workleap/wl-squide/commit/6bf9a65f222a6201655cf1ee525e94211aabe0b7) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Honeycomb instrumentation is now registered when an Honeycomb client is provided to the `initializeFirefly` function rather than by implicitly using global variables. Also updated dependency versions.

### Patch Changes

- Updated dependencies [[`6bf9a65`](https://github.com/workleap/wl-squide/commit/6bf9a65f222a6201655cf1ee525e94211aabe0b7)]:
  - @squide/module-federation@7.0.2
  - @squide/react-router@8.1.1
  - @squide/core@6.1.1
  - @squide/msw@4.0.2

## 14.1.0

### Minor Changes

- [#313](https://github.com/workleap/wl-squide/pull/313) [`bea660b`](https://github.com/workleap/wl-squide/commit/bea660bf827dd123a52f6062a7be8865dc99055b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Hardened Honeycomb integration and added support for React Router relative paths.

### Patch Changes

- Updated dependencies [[`bea660b`](https://github.com/workleap/wl-squide/commit/bea660bf827dd123a52f6062a7be8865dc99055b)]:
  - @squide/react-router@8.1.0
  - @squide/core@6.1.0
  - @squide/module-federation@7.0.1
  - @squide/msw@4.0.1

## 14.0.0

### Major Changes

- [#311](https://github.com/workleap/wl-squide/pull/311) [`cc52e8b`](https://github.com/workleap/wl-squide/commit/cc52e8bfbe9d3d215f51d12755743f17c0c69772) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Deferred registration functions now receives a runtime instance as the first argument. This new scope runtime instance should used whenever runtime access is required within a deferred registration function scope.

  Before:

  The `runtime` argument of the registration function is used to register the navigation item.

  ```ts !#1,2,4
  export const register: ModuleRegisterFunction<
    FireflyRuntime,
    unknown,
    DeferredRegistrationData
  > = (runtime) => {
    return ({ featureFlags }, operation) => {
      if (featureFlags.featureA) {
        runtime.registerNavigationItem({
          $id: "feature-a",
          $label: operation === "register" ? "Feature A" : "Feature A updated",
          to: "/feature-a",
        });
      }
    };
  };
  ```

  After:

  The `deferredRuntime` argument of the **deferred** registration function is used to register the navigation item.

  ```ts !#2,4
  export const register: ModuleRegisterFunction<
    FireflyRuntime,
    unknown,
    DeferredRegistrationData
  > = (runtime) => {
    return (deferredRuntime, { featureFlags }, operation) => {
      if (featureFlags.featureA) {
        deferredRuntime.registerNavigationItem({
          $id: "feature-a",
          $label: operation === "register" ? "Feature A" : "Feature A updated",
          to: "/feature-a",
        });
      }
    };
  };
  ```

### Patch Changes

- Updated dependencies [[`cc52e8b`](https://github.com/workleap/wl-squide/commit/cc52e8bfbe9d3d215f51d12755743f17c0c69772)]:
  - @squide/module-federation@7.0.0
  - @squide/react-router@8.0.0
  - @squide/core@6.0.0
  - @squide/msw@4.0.0

## 13.3.1

### Patch Changes

- [#307](https://github.com/workleap/wl-squide/pull/307) [`4bd0a34`](https://github.com/workleap/wl-squide/commit/4bd0a34b443caeb12f6c65faa5443c4a48784562) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fix Honeycomb traces for certain usecases, including global data fetch failures.

## 13.3.0

### Minor Changes

- [#302](https://github.com/workleap/wl-squide/pull/302) [`e55c60b`](https://github.com/workleap/wl-squide/commit/e55c60b8e5a3c258a5a7d667ce990f73021f8e5d) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Improved the logging API.

### Patch Changes

- Updated dependencies [[`e55c60b`](https://github.com/workleap/wl-squide/commit/e55c60b8e5a3c258a5a7d667ce990f73021f8e5d)]:
  - @squide/module-federation@6.5.0
  - @squide/react-router@7.3.0
  - @squide/core@5.7.0
  - @squide/msw@3.5.0

## 13.2.0

### Minor Changes

- [#300](https://github.com/workleap/wl-squide/pull/300) [`8d3eae2`](https://github.com/workleap/wl-squide/commit/8d3eae2ee4dc0331f83047e3ef313c6abb15dc3f) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Improved the logging API.

### Patch Changes

- Updated dependencies [[`8d3eae2`](https://github.com/workleap/wl-squide/commit/8d3eae2ee4dc0331f83047e3ef313c6abb15dc3f)]:
  - @squide/module-federation@6.4.0
  - @squide/react-router@7.2.0
  - @squide/core@5.6.0
  - @squide/msw@3.4.0

## 13.1.1

### Patch Changes

- [#298](https://github.com/workleap/wl-squide/pull/298) [`6a81ee3`](https://github.com/workleap/wl-squide/commit/6a81ee3fdf73726fb0bf050d960e4f16f807b4a7) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fix Honeycomb integration. Previously `globalThis.__WLP_HONEYCOMB_REGISTER_DYNAMIC_FETCH_REQUEST_HOOK` was exposed by `@workleap/honeycomb` instead of `globalThis.__WLP_HONEYCOMB_REGISTER_DYNAMIC_FETCH_REQUEST_HOOK__`.

  This PR support both until every application migrate to a new version of this package and `@workleap/honeycomb`.

## 13.1.0

### Minor Changes

- [#296](https://github.com/workleap/wl-squide/pull/296) [`a143988`](https://github.com/workleap/wl-squide/commit/a1439886931f773ff8e71fa8dd8b429108525717) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies.

### Patch Changes

- Updated dependencies [[`a143988`](https://github.com/workleap/wl-squide/commit/a1439886931f773ff8e71fa8dd8b429108525717)]:
  - @squide/module-federation@6.3.0
  - @squide/react-router@7.1.0
  - @squide/core@5.5.0
  - @squide/msw@3.3.0

## 13.0.3

### Patch Changes

- [#291](https://github.com/workleap/wl-squide/pull/291) [`f0ed2f2`](https://github.com/workleap/wl-squide/commit/f0ed2f2f226e5e614fab05b8affdcebb94dd2755) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Remove redundant error tracing with Honeycomb instrumentation.

## 13.0.2

### Patch Changes

- [#289](https://github.com/workleap/wl-squide/pull/289) [`ee6f7d5`](https://github.com/workleap/wl-squide/commit/ee6f7d52ff6afa8ac757770c89b39978c40a70bc) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fixed Honeycomb telemetry traces when data fetching fails and bumped dependencies versions.

- Updated dependencies [[`ee6f7d5`](https://github.com/workleap/wl-squide/commit/ee6f7d52ff6afa8ac757770c89b39978c40a70bc)]:
  - @squide/module-federation@6.2.9
  - @squide/react-router@7.0.7
  - @squide/core@5.4.9
  - @squide/msw@3.2.9

## 13.0.1

### Patch Changes

- [#279](https://github.com/workleap/wl-squide/pull/279) [`9d15afc`](https://github.com/workleap/wl-squide/commit/9d15afc8b75c69dc3f0239876fb25a1d72ed9b29) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The `opentelemetry/api` package has been moved from an optional peer dependency to a regular peer dependency.

## 13.0.0

### Major Changes

- [#276](https://github.com/workleap/wl-squide/pull/276) [`e46df52`](https://github.com/workleap/wl-squide/commit/e46df52956a32e2487cf113bdc383033aac7a023) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Deprecated `@squide/firefly-honeycomb` and moved honeycomb features directly into `@squide/firefly`. Honeycomb instrumentation is now automatically registered when Squide detected that the host application has register Honeycomb instrumentation using the `@workleap/honeycomb` package.

  Before:

  ```ts
  import { ConsoleLogger, initializeFirefly } from "@squide/firefly";
  import { registerHoneycombInstrumentation } from "@squide/firefly-honeycomb";
  import { register as registerMyLocalModule } from "@sample/local-module";
  import { registerHost } from "./register.tsx";

  const runtime = initializeFirefly({
    localModules: [registerHost, registerMyLocalModule],
    remotes: Remotes,
    loggers: [(x) => new ConsoleLogger(x)],
  });

  registerHoneycombInstrumentation(
    runtime,
    "sample",
    "squide-sample",
    [/.+/g],
    {
      proxy: "https://my-proxy.com",
    }
  );
  ```

  After:

  ```ts
  import { ConsoleLogger, initializeFirefly } from "@squide/firefly";
  import { registerHoneycombInstrumentation } from "@workleap/honeycomb";
  import { register as registerMyLocalModule } from "@sample/local-module";
  import { registerHost } from "./register.tsx";

  // Register Honeycomb instrumentation BEFORE initializing Squide.
  registerHoneycombInstrumentation("sample", "squide-sample", [/.+/g], {
    proxy: "https://my-proxy.com",
  });

  const runtime = initializeFirefly({
    localModules: [registerHost, registerMyLocalModule],
    remotes: Remotes,
    loggers: [(x) => new ConsoleLogger(x)],
  });
  ```

## 12.0.4

### Patch Changes

- [#271](https://github.com/workleap/wl-squide/pull/271) [`fdc2dc5`](https://github.com/workleap/wl-squide/commit/fdc2dc5acb7ebec0d3b22f1a29ff1801930f1f57) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies.

- Updated dependencies [[`fdc2dc5`](https://github.com/workleap/wl-squide/commit/fdc2dc5acb7ebec0d3b22f1a29ff1801930f1f57)]:
  - @squide/module-federation@6.2.8
  - @squide/react-router@7.0.6
  - @squide/core@5.4.8
  - @squide/msw@3.2.8

## 12.0.3

### Patch Changes

- [#269](https://github.com/workleap/wl-squide/pull/269) [`d3a3fa0`](https://github.com/workleap/wl-squide/commit/d3a3fa05fe75db24a128263e8a2df57233769298) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies.

- Updated dependencies [[`d3a3fa0`](https://github.com/workleap/wl-squide/commit/d3a3fa05fe75db24a128263e8a2df57233769298)]:
  - @squide/module-federation@6.2.7
  - @squide/react-router@7.0.5
  - @squide/core@5.4.7
  - @squide/msw@3.2.7

## 12.0.2

### Patch Changes

- [#256](https://github.com/workleap/wl-squide/pull/256) [`6c4ee56`](https://github.com/workleap/wl-squide/commit/6c4ee5624141a51d6eefd99dd053e81eb5b08e5c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Update dependencies versioning to the new Workleap's internal guidelines.

- Updated dependencies [[`6c4ee56`](https://github.com/workleap/wl-squide/commit/6c4ee5624141a51d6eefd99dd053e81eb5b08e5c)]:
  - @squide/module-federation@6.2.6
  - @squide/react-router@7.0.4
  - @squide/core@5.4.6
  - @squide/msw@3.2.6

## 12.0.1

### Patch Changes

- [#252](https://github.com/workleap/wl-squide/pull/252) [`470252f`](https://github.com/workleap/wl-squide/commit/470252f11efe5d84a40e9c60c3bfc13d9f3bf049) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The bootstrapping store wasn't in sync if the modules were initially either "registered" or "ready".

## 12.0.0

### Major Changes

- [#249](https://github.com/workleap/wl-squide/pull/249) [`9429e98`](https://github.com/workleap/wl-squide/commit/9429e98382f054ed560297aa8a1e54caba40db4f) Thanks [@patricklafrance](https://github.com/patricklafrance)! - - Replace the `bootstrap` function by a new `initializeFirefly` function that takes care of creating the `FireflyRuntime` instance.
  - The `FireflyRuntime` instance now expose a new `BootstrappingStore` instance.

### Patch Changes

- Updated dependencies [[`9429e98`](https://github.com/workleap/wl-squide/commit/9429e98382f054ed560297aa8a1e54caba40db4f), [`9429e98`](https://github.com/workleap/wl-squide/commit/9429e98382f054ed560297aa8a1e54caba40db4f)]:
  - @squide/module-federation@6.2.5
  - @squide/core@5.4.5
  - @squide/msw@3.2.5
  - @squide/react-router@7.0.3

## 11.0.0

### Major Changes

- [#247](https://github.com/workleap/wl-squide/pull/247) [`ddcb106`](https://github.com/workleap/wl-squide/commit/ddcb106a6b3522e09d1ab92c417725185ffc64e6) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The `bootstrap` function is not async anymore.

### Patch Changes

- Updated dependencies [[`ddcb106`](https://github.com/workleap/wl-squide/commit/ddcb106a6b3522e09d1ab92c417725185ffc64e6), [`ddcb106`](https://github.com/workleap/wl-squide/commit/ddcb106a6b3522e09d1ab92c417725185ffc64e6)]:
  - @squide/core@5.4.4
  - @squide/module-federation@6.2.4
  - @squide/msw@3.2.4
  - @squide/react-router@7.0.2

## 10.0.1

### Patch Changes

- [#244](https://github.com/workleap/wl-squide/pull/244) [`5d13eb0`](https://github.com/workleap/wl-squide/commit/5d13eb038a724b499b820d7e1dc864c87954510b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies.

- Updated dependencies [[`5d13eb0`](https://github.com/workleap/wl-squide/commit/5d13eb038a724b499b820d7e1dc864c87954510b)]:
  - @squide/module-federation@6.2.3
  - @squide/react-router@7.0.1
  - @squide/core@5.4.3
  - @squide/msw@3.2.3

## 10.0.0

### Major Changes

- [#240](https://github.com/workleap/wl-squide/pull/240) [`9a85d23`](https://github.com/workleap/wl-squide/commit/9a85d23b03584e9d98c28d504f5cef3e62b298db) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to React Router v7.

### Patch Changes

- Updated dependencies [[`9a85d23`](https://github.com/workleap/wl-squide/commit/9a85d23b03584e9d98c28d504f5cef3e62b298db)]:
  - @squide/react-router@7.0.0

## 9.3.4

### Patch Changes

- Updated dependencies [[`84cf5d0`](https://github.com/workleap/wl-squide/commit/84cf5d071164465cfc8e8e1d15369d781eea8f3f)]:
  - @squide/react-router@6.4.4

## 9.3.3

### Patch Changes

- [#231](https://github.com/workleap/wl-squide/pull/231) [`3c6bce0`](https://github.com/workleap/wl-squide/commit/3c6bce0cd559d0b8517d644661b6fb2b818ab2f6) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Packages now includes source code and sourcemap.

- Updated dependencies [[`3c6bce0`](https://github.com/workleap/wl-squide/commit/3c6bce0cd559d0b8517d644661b6fb2b818ab2f6)]:
  - @squide/module-federation@6.2.2
  - @squide/react-router@6.4.3
  - @squide/core@5.4.2
  - @squide/msw@3.2.2

## 9.3.2

### Patch Changes

- Updated dependencies [[`4eb46d6`](https://github.com/workleap/wl-squide/commit/4eb46d69283804a5809494f7275f9d447022a97d)]:
  - @squide/react-router@6.4.2

## 9.3.1

### Patch Changes

- [#221](https://github.com/workleap/wl-squide/pull/221) [`8411080`](https://github.com/workleap/wl-squide/commit/8411080dfd0df6d0eafb01888298154fa5e5d925) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fix deferred registrations.

- Updated dependencies [[`8411080`](https://github.com/workleap/wl-squide/commit/8411080dfd0df6d0eafb01888298154fa5e5d925)]:
  - @squide/module-federation@6.2.1
  - @squide/react-router@6.4.1
  - @squide/core@5.4.1
  - @squide/msw@3.2.1

## 9.3.0

### Minor Changes

- [#219](https://github.com/workleap/wl-squide/pull/219) [`25cb482`](https://github.com/workleap/wl-squide/commit/25cb482779ee280f3f7109de4607b92dcfeef7f3) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Now dispatching events to enable instrumentation packages for observability platforms.

### Patch Changes

- Updated dependencies [[`25cb482`](https://github.com/workleap/wl-squide/commit/25cb482779ee280f3f7109de4607b92dcfeef7f3)]:
  - @squide/module-federation@6.2.0
  - @squide/react-router@6.4.0
  - @squide/core@5.4.0
  - @squide/msw@3.2.0

## 9.2.1

### Patch Changes

- Updated dependencies [[`8ee26fd`](https://github.com/workleap/wl-squide/commit/8ee26fd6ab7126bacf3dec900629fbd045dfd180)]:
  - @squide/react-router@6.3.0
  - @squide/core@5.3.0
  - @squide/module-federation@6.1.1
  - @squide/msw@3.1.1

## 9.2.0

### Minor Changes

- [#204](https://github.com/workleap/wl-squide/pull/204) [`d3f7b9c`](https://github.com/workleap/wl-squide/commit/d3f7b9c6aa80249cd898916f6315ea27c4526812) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The `registerNavigationItem` function now accepts a `sectionId` option to nest the item under a specific navigation section:

  ```ts
  runtime.registerNavigationItem(
    {
      $id: "link",
      $label: "Link",
      to: "/link",
    },
    {
      sectionId: "some-section",
    }
  );
  ```

### Patch Changes

- Updated dependencies [[`d3f7b9c`](https://github.com/workleap/wl-squide/commit/d3f7b9c6aa80249cd898916f6315ea27c4526812)]:
  - @squide/module-federation@6.1.0
  - @squide/react-router@6.2.0
  - @squide/core@5.2.0
  - @squide/msw@3.1.0

## 9.1.1

### Patch Changes

- [#197](https://github.com/workleap/wl-squide/pull/197) [`0c43a84`](https://github.com/workleap/wl-squide/commit/0c43a8441d3079e0206c9c0ebbc11c6401de82ae) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fix useProtectedDataQueries isReady result value.

## 9.1.0

### Minor Changes

- [#195](https://github.com/workleap/wl-squide/pull/195) [`98e4839`](https://github.com/workleap/wl-squide/commit/98e48393fda27ebb2974ecc1e2f71b09f4e84953) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Replaced the `ManagedRoutes` placeholder by the `PublicRoutes` and `ProtectedRoutes` placeholder.

  Before:

  ```tsx
  import {
    ManagedRoutes,
    type ModuleRegisterFunction,
    type FireflyRuntime,
  } from "@squide/firefly";
  import { RootLayout } from "./RootLayout.tsx";

  export const registerHost: ModuleRegisterFunction<FireflyRuntime> = (
    runtime
  ) => {
    runtime.registerRoute(
      {
        element: <RootLayout />,
        children: [ManagedRoutes],
      },
      {
        hoist: true,
      }
    );
  };
  ```

  Now:

  ```tsx
  import {
    PublicRoutes,
    ProtectedRoutes,
    type ModuleRegisterFunction,
    type FireflyRuntime,
  } from "@squide/firefly";
  import { RootLayout } from "./RootLayout.tsx";

  export const registerHost: ModuleRegisterFunction<FireflyRuntime> = (
    runtime
  ) => {
    runtime.registerRoute(
      {
        element: <RootLayout />,
        children: [PublicRoutes, ProtectedRoutes],
      },
      {
        hoist: true,
      }
    );
  };
  ```

  Or:

  ```tsx
  import {
    PublicRoutes,
    ProtectedRoutes,
    type ModuleRegisterFunction,
    type FireflyRuntime,
  } from "@squide/firefly";
  import { RootLayout } from "./RootLayout.tsx";

  export const registerHost: ModuleRegisterFunction<FireflyRuntime> = (
    runtime
  ) => {
    runtime.registerRoute(
      {
        element: <RootLayout />,
        children: [
          PublicRoutes,
          {
            element: <AuthenticationBoundary />,
            children: [
              {
                element: <AuthenticatedLayout />,
                children: [ProtectedRoutes],
              },
            ],
          },
        ],
      },
      {
        hoist: true,
      }
    );
  };
  ```

  This release also includes a new `runtime.registerPublicRoute()` function.

### Patch Changes

- Updated dependencies [[`98e4839`](https://github.com/workleap/wl-squide/commit/98e48393fda27ebb2974ecc1e2f71b09f4e84953)]:
  - @squide/react-router@6.1.0
  - @squide/core@5.1.0
  - @squide/module-federation@6.0.2
  - @squide/msw@3.0.2

## 9.0.1

### Patch Changes

- [#191](https://github.com/workleap/wl-squide/pull/191) [`2b62c53`](https://github.com/workleap/wl-squide/commit/2b62c539b0f3123cb47475566181e0b446ea6b40) Thanks [@patricklafrance](https://github.com/patricklafrance)! - `useNavigationItems` now accepts `useRuntimeNavigationItems` options.

- Updated dependencies [[`2b62c53`](https://github.com/workleap/wl-squide/commit/2b62c539b0f3123cb47475566181e0b446ea6b40)]:
  - @squide/react-router@6.0.1
  - @squide/core@5.0.1
  - @squide/module-federation@6.0.1
  - @squide/msw@3.0.1

## 9.0.0

### Major Changes

- [#182](https://github.com/workleap/wl-squide/pull/182) [`58cf066`](https://github.com/workleap/wl-squide/commit/58cf066e87e23611510c254cca96016bd2bad08a) Thanks [@patricklafrance](https://github.com/patricklafrance)! - ## Firefly v9

  This major version of @squide/firefly introduces TanStack Query as the official library for fetching the global data of a Squide's application and features a complete rewrite of the AppRouter component, which now uses a state machine to manage the application's bootstrapping flow.

  Prior to v9, Squide applications couldn't use TanStack Query to fetch global data, making it challenging for Workleap's applications to keep their global data in sync with the server state. With v9, applications can now leverage custom wrappers of the useQueries hook to fetch and keep their global data up-to-date with the server state. Additionally, the new deferred registrations update feature allows applications to even keep their conditional navigation items in sync with the server state.

  Finally, with v9, Squide's philosophy has evolved. We used to describe Squide as a shell for federated applications. Now, we refer to Squide as a shell for modular applications. After playing with Squide's local module feature for a while, we discovered that Squide offers significant value even for non-federated applications, which triggered this shift in philosophy.

  > For a full breakdown of the changres and a migration procedure, read the following [documentation](https://workleap.github.io/wl-squide/guides/migrate-to-firefly-v9/).

  ## Breaking changes

  - The `useAreModulesRegistered` hook has been removed, use the `useIsBootstrapping` hook instead.
  - The `useAreModulesReady` hook has been removed, use the `useIsBootstrapping` hook instead.
  - The `useIsMswStarted` hook has been removed, use the `useIsBootstrapping` hook instead.
  - The `completeModuleRegistrations` function as been removed use the `useDeferredRegistrations` hook instead.
  - The `completeLocalModulesRegistrations` function has been removed use the `useDeferredRegistrations` hook instead.
  - The `completeRemoteModuleRegistrations` function has been removed use the `useDeferredRegistrations` hook instead.
  - The `useSession` hook has been removed, define your own React context instead.
  - The `useIsAuthenticated` hook has been removed, define your own React context instead.
  - The `sessionAccessor` option has been removed from the `FireflyRuntime` options, define your own React context instead.
  - Removed supports for deferred routes.
  - Plugin's constructor now requires a runtime instance argument.
  - Plugins now registers with a factory function.
  - Full rewrite of the `AppRouter` component.

  ## Renamed

  - The `setMswAsStarted` function has been renamed to `setMswIsReady`.

  ## Others

  - The `@squide/firefly` package now takes a peerDependency on `@tanstack/react-query`.
  - The `@squide/firefly` package doesn't takes a peerDependency on `react-error-boundary` anymore.

  ## New hooks and functions

  - A new `useIsBoostrapping` hook is now available.
  - A new `useDeferredRegistrations` hook is now available.
  - A new `usePublicDataQueries` hook is now available.
  - A new `useProtectedDataQueries` hook is now available.
  - A new `isGlobalDataQueriesError` function is now available.

  ## Improvements

  - Deferred registration functions now always receive a `data` argument.
  - Deferred registration functions now receives a new `operation` argument.
  - Navigation items now include a `$canRender` option, enabling modules to control whether a navigation item should be rendered.
  - New `$key` option for navigation items.

  For more details about the changes and a migration procedure, read the following [documentation](https://workleap.github.io/wl-squide/guides/migrate-to-firefly-v9/).

### Patch Changes

- Updated dependencies [[`58cf066`](https://github.com/workleap/wl-squide/commit/58cf066e87e23611510c254cca96016bd2bad08a)]:
  - @squide/core@5.0.0
  - @squide/module-federation@6.0.0
  - @squide/msw@3.0.0
  - @squide/react-router@6.0.0

## 8.0.0

### Major Changes

- [#168](https://github.com/workleap/wl-squide/pull/168) [`89ace29`](https://github.com/workleap/wl-squide/commit/89ace29b9aeadbbe83cfa71dd137b9f1a115c283) Thanks [@patricklafrance](https://github.com/patricklafrance)! - This release Migrates Squide from Webpack Module Federation to [Module Federation 2.0](https://module-federation.io/guide/start/quick-start.html).

  This release deprecates the following packages:

  - `@squide/webpack-module-federation`, use `@squide/module-federation` instead.
  - `@squide/firefly-configs`, use `@squide/firefly-webpack-configs` instead.

  And introduce a few changes to existing API:

  - The `FireflyRuntime` nows accept a `useMsw` option and expose a new `isMswEnabled` getter:

  ```ts
  // bootstrap.tsx

  import { FireflyRuntime } from "@squide/firefly";

  const runtime = new FireflyRuntime({
    useMsw: true,
  });

  // Use the runtime to determine if MSW handlers should be registered.
  if (runtime.isMswEnabled) {
    // ...
  }
  ```

  - The `registerRemoteModules` function doesn't accept the remotes URL anymore. The remotes URL should be configured in the webpack configuration files.

  Previously:

  ```ts
  // bootstrap.tsx

  import {
    registerRemoteModules,
    type RemoteDefinition,
  } from "@squide/firefly";

  const Remotes: RemoteDefinition = [
    {
      name: "remote1",
      url: "http://localhost:8081",
    },
  ];

  await registerRemoteModules(Remotes, runtime);
  ```

  ```js
  // webpack.dev.js

  import { defineDevHostConfig } from "@squide/firefly-webpack-configs";
  import { swcConfig } from "./swc.dev.js";

  export default defineDevHostConfig(swcConfig, 8080, {
    overlay: false,
  });
  ```

  Now:

  ```ts
  // bootstrap.tsx

  import {
    registerRemoteModules,
    type RemoteDefinition,
  } from "@squide/firefly";

  const Remotes: RemoteDefinition = [
    {
      name: "remote1",
    },
  ];

  await registerRemoteModules(Remotes, runtime);
  ```

  ```js
  // webpack.dev.js

  import { defineDevHostConfig } from "@squide/firefly-webpack-configs";
  import { swcConfig } from "./swc.dev.js";

  /**
   * @typedef {import("@squide/firefly-webpack-configs").RemoteDefinition}[]
   */
  export const Remotes = [
    {
      name: "remote1",
      url: "http://localhost:8081",
    },
  ];

  export default defineDevHostConfig(swcConfig, 8080, Remotes, {
    overlay: false,
  });
  ```

  To migrate:

  1. Replace the `@squide/webpack-module-federation` dependency by `@squide/module-federation`.

  2. Replace the `@squide/firefly-configs` dependency by `@squide/firefly-webpack-configs`.

  3. Move the remotes URL from the `bootstrap.tsx` file to the `webpack.*.js` files.

  4. Integrate the new `useMsw` and `isMswEnabled` props.

### Patch Changes

- Updated dependencies [[`89ace29`](https://github.com/workleap/wl-squide/commit/89ace29b9aeadbbe83cfa71dd137b9f1a115c283)]:
  - @squide/module-federation@5.0.0
  - @squide/react-router@5.0.0
  - @squide/core@4.0.0
  - @squide/msw@2.0.14

## 7.0.0

### Major Changes

- [#158](https://github.com/workleap/wl-squide/pull/158) [`b8d5ea4`](https://github.com/workleap/wl-squide/commit/b8d5ea42c23c3291e428c9ff907a7cff2f3211eb) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Cleaned up dependencies.

### Patch Changes

- Updated dependencies [[`b8d5ea4`](https://github.com/workleap/wl-squide/commit/b8d5ea42c23c3291e428c9ff907a7cff2f3211eb)]:
  - @squide/webpack-module-federation@4.0.0

## 6.0.4

### Patch Changes

- [#154](https://github.com/workleap/wl-squide/pull/154) [`e440515`](https://github.com/workleap/wl-squide/commit/e4405150a3c364fd4029c345399891614a434176) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated packages.

- Updated dependencies [[`e440515`](https://github.com/workleap/wl-squide/commit/e4405150a3c364fd4029c345399891614a434176), [`e440515`](https://github.com/workleap/wl-squide/commit/e4405150a3c364fd4029c345399891614a434176)]:
  - @squide/webpack-module-federation@3.0.8
  - @squide/react-router@4.1.3
  - @squide/msw@2.0.13
  - @squide/core@3.4.0

## 6.0.3

### Patch Changes

- [#152](https://github.com/workleap/wl-squide/pull/152) [`d27fe71`](https://github.com/workleap/wl-squide/commit/d27fe717f899e395c3f01af86aac3e015159d719) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependency versions.

- Updated dependencies [[`d27fe71`](https://github.com/workleap/wl-squide/commit/d27fe717f899e395c3f01af86aac3e015159d719)]:
  - @squide/webpack-module-federation@3.0.7
  - @squide/react-router@4.1.2
  - @squide/core@3.3.2
  - @squide/msw@2.0.12

## 6.0.2

### Patch Changes

- Updated dependencies [[`d091846`](https://github.com/workleap/wl-squide/commit/d091846502bed6b783b69ab8eff7ae36d8e25449)]:
  - @squide/core@3.3.1
  - @squide/msw@2.0.11
  - @squide/react-router@4.1.1
  - @squide/webpack-module-federation@3.0.6

## 6.0.1

### Patch Changes

- [#148](https://github.com/workleap/wl-squide/pull/148) [`a448347`](https://github.com/workleap/wl-squide/commit/a4483478bb8b7ef1f24513244e8c2410bdb86bc1) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Internal changes.

- Updated dependencies [[`a448347`](https://github.com/workleap/wl-squide/commit/a4483478bb8b7ef1f24513244e8c2410bdb86bc1)]:
  - @squide/react-router@4.1.0

## 6.0.0

### Major Changes

- [#144](https://github.com/workleap/wl-squide/pull/144) [`39d0bbe4`](https://github.com/workleap/wl-squide/commit/39d0bbe45902d54832e9aa8deb2c1949a2cf3c5f) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Moved the webpack define functions to the new `@squide/firefly-configs` package.

### Patch Changes

- Updated dependencies [[`39d0bbe4`](https://github.com/workleap/wl-squide/commit/39d0bbe45902d54832e9aa8deb2c1949a2cf3c5f), [`39d0bbe4`](https://github.com/workleap/wl-squide/commit/39d0bbe45902d54832e9aa8deb2c1949a2cf3c5f)]:
  - @squide/core@3.3.0
  - @squide/react-router@4.0.4
  - @squide/msw@2.0.10
  - @squide/webpack-module-federation@3.0.5

## 5.0.0

### Patch Changes

- [#140](https://github.com/workleap/wl-squide/pull/140) [`6eaf4ac3`](https://github.com/workleap/wl-squide/commit/6eaf4ac3f6ac88b62045ce280562a5887589026b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Internal changes

- Updated dependencies [[`6eaf4ac3`](https://github.com/workleap/wl-squide/commit/6eaf4ac3f6ac88b62045ce280562a5887589026b)]:
  - @squide/webpack-configs@1.2.0

## 4.0.3

### Patch Changes

- [#137](https://github.com/workleap/wl-squide/pull/137) [`2f5946f9`](https://github.com/workleap/wl-squide/commit/2f5946f9c51740dc0d207d53085b143d9f1e407c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Improved the no custom 404 route handling.

- Updated dependencies [[`2f5946f9`](https://github.com/workleap/wl-squide/commit/2f5946f9c51740dc0d207d53085b143d9f1e407c)]:
  - @squide/react-router@4.0.3

## 4.0.2

### Patch Changes

- [#135](https://github.com/workleap/wl-squide/pull/135) [`8e73083`](https://github.com/workleap/wl-squide/commit/8e73083bb90a6f23495ac6a8dca0245862ee2c9a) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fixing a remaining issue with deferred registrations that depends on protected data.

- Updated dependencies [[`8e73083`](https://github.com/workleap/wl-squide/commit/8e73083bb90a6f23495ac6a8dca0245862ee2c9a)]:
  - @squide/react-router@4.0.2

## 4.0.1

### Patch Changes

- [#133](https://github.com/workleap/wl-squide/pull/133) [`1cda1be`](https://github.com/workleap/wl-squide/commit/1cda1be30779d1a1d5d2e21eac043baff20c0f7e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - - To prevent the consumer from always handling the AbortSignal error, a default catch has been added to the `AppRouter` component. The consumer can still handler the AbortSignal error if he needs to.

  - When a user makes a direct hit to a deferred route that depends on protected data, the protected data was undefined. The reason was that by default, an unregistered route was considered as a public route. The code has been updated to consider an uregistered route as a protected route. The upside is that deferred routes can now depends on protected data. The downside is that a public deferred route will trigger the loading of the protected data. As we don't expect to have public deferred route at the moment it doesn't seems like an issue.

- Updated dependencies [[`1cda1be`](https://github.com/workleap/wl-squide/commit/1cda1be30779d1a1d5d2e21eac043baff20c0f7e), [`1cda1be`](https://github.com/workleap/wl-squide/commit/1cda1be30779d1a1d5d2e21eac043baff20c0f7e), [`1cda1be`](https://github.com/workleap/wl-squide/commit/1cda1be30779d1a1d5d2e21eac043baff20c0f7e)]:
  - @squide/webpack-module-federation@3.0.4
  - @squide/react-router@4.0.1
  - @squide/core@3.2.1
  - @squide/webpack-configs@1.1.3
  - @squide/msw@2.0.9

## 4.0.0

### Major Changes

- [#131](https://github.com/workleap/wl-squide/pull/131) [`7caa44b`](https://github.com/workleap/wl-squide/commit/7caa44ba81a97d0705caf2f56e6536ae285c920d) Thanks [@patricklafrance](https://github.com/patricklafrance)! - - The `AppRouter` component now requires to define a `RouterProvider` as a child. This change has been made to provide more flexibility on the consumer side about the definition of the React Router router.

  Before:

  ```tsx
  <AppRouter
      fallbackElement={...}
      errorElement={...}
      waitForMsw={...}
   />
  ```

  Now:

  ```tsx
  <AppRouter
      fallbackElement={...}
      errorElement={...}
      waitForMsw={...}
  >
      {(routes, providerProps) => (
          <RouterProvider router={createBrowserRouter(routes)} {...providerProps} />
      )}
  </AppRouter>
  ```

  - When in development and using React strict mode, the public and protected handler can be called twice. This issue highlighted that the `AppRouter` component doesn't equipe correctly the handlers to dispose of previous HTTP requests if they are called multiple times because of re-renders. Therefore, the handlers now receives an [AbortSignal](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal) that should be forwared to the HTTP client initiating the fetch request.
  - The fix also requires the consumer to provide new properties (`isPublicDataLoaded` and `isProtectedDataLoaded`) indicating whether or not the public and/or protected data has been loaded.

  ```tsx
  async function fetchPublicData(setFeatureFlags: (featureFlags: FeatureFlags) => void, signal: AbortSignal) {
      try {
          const response = await fetch("/api/feature-flags", {
              signal
          });

          if (response.ok) {
              const data = await response.json();

              setFeatureFlags(data);
          }
      } catch (error: unknown) {
          if (!signal.aborted) {
              throw error;
          }
      }
  }

  const [featureFlags, setFeatureFlags] = useState<FeatureFlags>();

  const handleLoadPublicData = useCallback((signal: AbortSignal) => {
      return fetchPublicData(setFeatureFlags, signal);
  }, []);

  <AppRouter
      onLoadPublicData={handleLoadPublicData}
      isPublicDataLoaded={!!featureFlags}
      fallbackElement={...}
      errorElement={...}
      waitForMsw={...}
  >
      {(routes, providerProps) => (
          <RouterProvider router={createBrowserRouter(routes)} {...providerProps} />
      )}
  </AppRouter>
  ```

  - Fixed an issue where the deferred registrations could be completed before the protected data has been loaded.

### Patch Changes

- Updated dependencies [[`7caa44b`](https://github.com/workleap/wl-squide/commit/7caa44ba81a97d0705caf2f56e6536ae285c920d), [`7caa44b`](https://github.com/workleap/wl-squide/commit/7caa44ba81a97d0705caf2f56e6536ae285c920d)]:
  - @squide/core@3.2.0
  - @squide/react-router@4.0.0
  - @squide/msw@2.0.8
  - @squide/webpack-module-federation@3.0.3
  - @squide/webpack-configs@1.1.2

## 3.0.3

### Patch Changes

- [#128](https://github.com/workleap/wl-squide/pull/128) [`4c3b6f1`](https://github.com/workleap/wl-squide/commit/4c3b6f1929364844dda6c1190fc45c3b037e8df9) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Internally changed the usage of `setInterval` for `useSyncExternalStore`.

- Updated dependencies [[`4c3b6f1`](https://github.com/workleap/wl-squide/commit/4c3b6f1929364844dda6c1190fc45c3b037e8df9)]:
  - @squide/core@3.1.1
  - @squide/msw@2.0.7
  - @squide/webpack-module-federation@3.0.2
  - @squide/react-router@3.0.2
  - @squide/webpack-configs@1.1.1

## 3.0.2

### Patch Changes

- [#122](https://github.com/workleap/wl-squide/pull/122) [`cda7873`](https://github.com/workleap/wl-squide/commit/cda7873dcffbf424a625cf40c56a12eacbb2632e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Internal minor changes

- Updated dependencies [[`cda7873`](https://github.com/workleap/wl-squide/commit/cda7873dcffbf424a625cf40c56a12eacbb2632e)]:
  - @squide/msw@2.0.6

## 3.0.1

### Patch Changes

- [#118](https://github.com/workleap/wl-squide/pull/118) [`4864d30`](https://github.com/workleap/wl-squide/commit/4864d30764021a91d5827abb5b3ae7a4b4302c31) Thanks [@tjosepo](https://github.com/tjosepo)! - Omit "router" from routerProviderProps

## 3.0.0

### Minor Changes

- [#115](https://github.com/workleap/wl-squide/pull/115) [`568255a`](https://github.com/workleap/wl-squide/commit/568255a50a519e7d19c8c2b03909559686cd24c4) Thanks [@patricklafrance](https://github.com/patricklafrance)! - - A new `features` option is now available with the `defineConfig` functions to add the `@squide/i18next` package to the shared dependencies.

### Patch Changes

- Updated dependencies [[`568255a`](https://github.com/workleap/wl-squide/commit/568255a50a519e7d19c8c2b03909559686cd24c4), [`568255a`](https://github.com/workleap/wl-squide/commit/568255a50a519e7d19c8c2b03909559686cd24c4), [`568255a`](https://github.com/workleap/wl-squide/commit/568255a50a519e7d19c8c2b03909559686cd24c4)]:
  - @squide/msw@2.0.5
  - @squide/core@3.1.0
  - @squide/webpack-configs@1.1.0
  - @squide/react-router@3.0.1
  - @squide/webpack-module-federation@3.0.1

## 2.0.0

### Minor Changes

- [#112](https://github.com/workleap/wl-squide/pull/112) [`a9dda1c`](https://github.com/workleap/wl-squide/commit/a9dda1c3b010f616556fc3313c1934e20a26bc11) Thanks [@patricklafrance](https://github.com/patricklafrance)! - - Added a new `FireflyRuntime` class. This class should be used by all consumer applications rather than the previous `Runtime` class from `@squide/react-router`.
  - The `FireflyRuntime` class has a `registerRequestHandlers` function and a `requestHandlers` getter. Consumer applications should use these instead of the `MSwPlugin`.
  - Added a new layer of define functions (`defineDevHostConfig`, `defineBuildHostConfig`, `defineDevRemoteModuleConfig`, `defineBuildRemoteModuleConfig`). These functions should be used by all consumer applications rather than the previous define functions from `@squide/wbepack-module-federation`.
  - Forward every exports from `@squide/core`, `@squide/react-router`, `@squide/webpack-module-federation`, `@squide/webpack-configs` and `@squide/msw`. Consumer applications should now import everything from `@squide/firefly` except the fakes implementations that should still be imported from `@squide/fakes`.

### Patch Changes

- Updated dependencies [[`a9dda1c`](https://github.com/workleap/wl-squide/commit/a9dda1c3b010f616556fc3313c1934e20a26bc11), [`a9dda1c`](https://github.com/workleap/wl-squide/commit/a9dda1c3b010f616556fc3313c1934e20a26bc11), [`a9dda1c`](https://github.com/workleap/wl-squide/commit/a9dda1c3b010f616556fc3313c1934e20a26bc11), [`a9dda1c`](https://github.com/workleap/wl-squide/commit/a9dda1c3b010f616556fc3313c1934e20a26bc11)]:
  - @squide/webpack-configs@1.0.0
  - @squide/webpack-module-federation@3.0.0
  - @squide/core@3.0.0
  - @squide/react-router@3.0.0
  - @squide/msw@2.0.4

## 1.0.1

### Patch Changes

- Updated dependencies [[`58097a2`](https://github.com/workleap/wl-squide/commit/58097a2fbaa7e5942cbe6f9b765fe471d52758d8)]:
  - @squide/msw@2.0.3

## 1.0.0

### Major Changes

- [#103](https://github.com/workleap/wl-squide/pull/103) [`b72fca3`](https://github.com/workleap/wl-squide/commit/b72fca38385ddacbcd80376c9afd0c9485658d90) Thanks [@patricklafrance](https://github.com/patricklafrance)! - This is a new package that offer a base `AppRouter` component for the "firefly" stack: React Router + MSW + Webpack

  Basic usage of the new base `AppRouter` component:

  ```tsx
  import { AppRouter as FireflyAppRouter } from "@squide/firefly";

  function Loading() {
    return <div>Loading...</div>;
  }

  function BootstrappingErrorBoundary() {
    return <div>An error occured while bootstrapping the application.</div>;
  }

  export function AppRouter() {
    return (
      <FireflyAppRouter
        fallbackElement={<Loading />}
        errorElement={<BootstrappingErrorBoundary />}
        waitForMsw={false}
      />
    );
  }
  ```

  Advanced usage with public data, protected data, MSW and deferred registrations:

  ```tsx
  export function AppRouter({
    waitForMsw,
    sessionManager,
    telemetryService,
  }: AppRouterProps) {
    // Could be done with a ref (https://react.dev/reference/react/useRef) to save a re-render but for this sample
    // it seemed unnecessary. If your application loads a lot of data at bootstrapping, it should be considered.
    const [featureFlags, setFeatureFlags] = useState<FeatureFlags>();
    const [subscription, setSubscription] = useState<Subscription>();

    const logger = useLogger();
    const runtime = useRuntime();

    const handleLoadPublicData = useCallback(
      (signal: AbortSignal) => {
        return fetchPublicData(setFeatureFlags, logger, signal);
      },
      [logger]
    );

    const handleLoadProtectedData = useCallback(
      (signal: AbortSignal) => {
        const setSession = (session: Session) => {
          sessionManager.setSession(session);
        };

        return fetchProtectedData(setSession, setSubscription, logger, signal);
      },
      [logger, sessionManager]
    );

    const handleCompleteRegistration = useCallback(() => {
      return completeModuleRegistrations(runtime, {
        featureFlags,
      });
    }, [runtime, featureFlags]);

    return (
      <FeatureFlagsContext.Provider value={featureFlags}>
        <SubscriptionContext.Provider value={subscription}>
          <TelemetryServiceContext.Provider value={telemetryService}>
            <FireflyAppRouter
              fallbackElement={<Loading />}
              errorElement={<BootstrappingErrorBoundary />}
              waitForMsw={waitForMsw}
              onLoadPublicData={handleLoadPublicData}
              onLoadProtectedData={handleLoadProtectedData}
              onCompleteRegistration={handleCompleteRegistration}
            />
          </TelemetryServiceContext.Provider>
        </SubscriptionContext.Provider>
      </FeatureFlagsContext.Provider>
    );
  }
  ```

### Patch Changes

- Updated dependencies [[`b72fca3`](https://github.com/workleap/wl-squide/commit/b72fca38385ddacbcd80376c9afd0c9485658d90), [`b72fca3`](https://github.com/workleap/wl-squide/commit/b72fca38385ddacbcd80376c9afd0c9485658d90), [`b72fca3`](https://github.com/workleap/wl-squide/commit/b72fca38385ddacbcd80376c9afd0c9485658d90)]:
  - @squide/react-router@2.0.2
  - @squide/webpack-module-federation@2.2.0
  - @squide/msw@2.0.2
