# @squide/react-router

## 10.2.9

### Patch Changes

- [#828](https://github.com/workleap/wl-squide/pull/828) [`bf0c733`](https://github.com/workleap/wl-squide/commit/bf0c73306fa759f0c53cf09b1c27ba34b3d8b019) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

## 10.2.8

### Patch Changes

- [#820](https://github.com/workleap/wl-squide/pull/820) [`410c08e`](https://github.com/workleap/wl-squide/commit/410c08e09f22a0b4cb222d94c6d20b6068456b73) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

## 10.2.7

### Patch Changes

- [#809](https://github.com/workleap/wl-squide/pull/809) [`3d3126b`](https://github.com/workleap/wl-squide/commit/3d3126b70f730f9a25613a561f8fa98f5dea67c4) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`3d3126b`](https://github.com/workleap/wl-squide/commit/3d3126b70f730f9a25613a561f8fa98f5dea67c4)]:
  - @squide/core@7.6.6

## 10.2.6

### Patch Changes

- [#803](https://github.com/workleap/wl-squide/pull/803) [`2f95cdd`](https://github.com/workleap/wl-squide/commit/2f95cdd3723cbbafe3385ff5ff8b8714fa8a01e5) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The package is now published from the protected `npm-publish` GitHub environment with npm Trusted Publishing. The code of the package did not change.
- Updated dependencies [[`2f95cdd`](https://github.com/workleap/wl-squide/commit/2f95cdd3723cbbafe3385ff5ff8b8714fa8a01e5)]:
  - @squide/core@7.6.5

## 10.2.5

### Patch Changes

- [#789](https://github.com/workleap/wl-squide/pull/789) [`af471d7`](https://github.com/workleap/wl-squide/commit/af471d7eefbaafaa81bec4c0b364456229c2d82d) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`af471d7`](https://github.com/workleap/wl-squide/commit/af471d7eefbaafaa81bec4c0b364456229c2d82d)]:
  - @squide/core@7.6.4

## 10.2.4

### Patch Changes

- [#762](https://github.com/workleap/wl-squide/pull/762) [`e5e03be`](https://github.com/workleap/wl-squide/commit/e5e03bebd4829c559128c539d7db6448f5bdc47e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.
- Updated dependencies [[`e5e03be`](https://github.com/workleap/wl-squide/commit/e5e03bebd4829c559128c539d7db6448f5bdc47e)]:
  - @squide/core@7.6.3

## 10.2.3

### Patch Changes

- [#743](https://github.com/workleap/wl-squide/pull/743) [`10fd934`](https://github.com/workleap/wl-squide/commit/10fd9348f471fa34a61d81906246acfc05298aaa) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Declare `@types/react` as an optional peer dependency, so the React types in the package declarations resolve under installs that link packages from outside the project, such as pnpm's global virtual store.
- Updated dependencies [[`10fd934`](https://github.com/workleap/wl-squide/commit/10fd9348f471fa34a61d81906246acfc05298aaa)]:
  - @squide/core@7.6.2

## 10.2.2

### Patch Changes

- [#725](https://github.com/workleap/wl-squide/pull/725) [`910ba4e`](https://github.com/workleap/wl-squide/commit/910ba4eae6a0375c29e5a8b89a8c74ba74fe0eee) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.
  
  - `@squide/firefly`, `@squide/msw`, `@squide/firefly-storybook` and `@squide/firefly-module-federation` now require `msw` `^3.0.3` as a peer dependency. With MSW 3, the `worker.start()` option `onUnhandledRequest` is renamed to `onUnhandledFrame`. Since `msw-storybook-addon` 2.x only supports MSW 2, `@squide/firefly-storybook` now requires `msw-storybook-addon` `^3.0.3`:
  
  ```ts
  await worker.start({
      onUnhandledFrame: "bypass"
  });
  ```
  
  - `@squide/firefly-rsbuild-configs` now uses `@workleap/rsbuild-configs` 5.x. When customizing HTTPS with `https: (defaults) => ({ ... })`, the `selfsignedOptions.days` option has been removed; use `selfsignedOptions.notAfterDate` instead. Self-signed certificates are now cached in `node_modules/.cache/basic-ssl`, so a new certificate is generated (and must be trusted again) on first run after upgrading.
- Updated dependencies [[`910ba4e`](https://github.com/workleap/wl-squide/commit/910ba4eae6a0375c29e5a8b89a8c74ba74fe0eee)]:
  - @squide/core@7.6.1

## 10.2.1

### Patch Changes

- [#706](https://github.com/workleap/wl-squide/pull/706) [`d37944e`](https://github.com/workleap/wl-squide/commit/d37944e0a82a459196ee08fb7bdea1bcf153d84c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.
- Updated dependencies [[`d37944e`](https://github.com/workleap/wl-squide/commit/d37944e0a82a459196ee08fb7bdea1bcf153d84c)]:
  - @squide/core@7.5.1

## 10.2.0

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

## 10.1.0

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

## 10.0.0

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

## 9.6.0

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

## 9.5.0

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

## 9.4.0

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

## 9.3.0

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

- Updated dependencies [[`fb2669e`](https://github.com/workleap/wl-squide/commit/fb2669e985e20d71363d50d6d703033afaf1c7a9)]:
  - @squide/core@7.2.0

## 9.2.0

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

## 9.1.0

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

## 9.0.0

### Major Changes

- [#639](https://github.com/workleap/wl-squide/pull/639) [`9ad83bb`](https://github.com/workleap/wl-squide/commit/9ad83bb34e71d64e76b7f2a390f4da3ef2ebcf87) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped the `react-router` peer dependency to `^8.2.0` (from `^7.15.0`). This is a breaking change — consuming applications must upgrade to React Router v8.

### Patch Changes

- Updated dependencies [[`9ad83bb`](https://github.com/workleap/wl-squide/commit/9ad83bb34e71d64e76b7f2a390f4da3ef2ebcf87)]:
  - @squide/core@7.1.1

## 8.2.0

### Minor Changes

- [#616](https://github.com/workleap/wl-squide/pull/616) [`be245cd`](https://github.com/workleap/wl-squide/commit/be245cd2141e9dc59fb328052ccbb8cd93e4937e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added `runtime.getNavigationItemsByMenu()` plus the matching `useRuntimeNavigationItemsByMenu` (`@squide/react-router`) and `useNavigationItemsByMenu` (`@squide/firefly`) hooks. The new APIs return the full navigation registry as a `Map<string, NavigationItem[]>` grouped by menu id. The returned map is a fresh, mutation-safe copy and is reference-stable across calls/renders until the registry changes (registration, deferred completion, or clear).

### Patch Changes

- Updated dependencies [[`be245cd`](https://github.com/workleap/wl-squide/commit/be245cd2141e9dc59fb328052ccbb8cd93e4937e)]:
  - @squide/core@7.1.0

## 8.1.22

### Patch Changes

- [#608](https://github.com/workleap/wl-squide/pull/608) [`9161c5d`](https://github.com/workleap/wl-squide/commit/9161c5d9bbcaacd5a5b07aa676e2d0febb4b0520) Thanks [@alexasselin008](https://github.com/alexasselin008)! - Fixed `registerPublicRoute` to propagate the public visibility to nested children. Children with an explicit visibility option are preserved.

## 8.1.21

### Patch Changes

- [#603](https://github.com/workleap/wl-squide/pull/603) [`1fb3adb`](https://github.com/workleap/wl-squide/commit/1fb3adb99bd9573b6029852887f440deb88ca6f2) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`1fb3adb`](https://github.com/workleap/wl-squide/commit/1fb3adb99bd9573b6029852887f440deb88ca6f2)]:
  - @squide/core@7.0.1

## 8.1.20

### Patch Changes

- [#590](https://github.com/workleap/wl-squide/pull/590) [`3803da9`](https://github.com/workleap/wl-squide/commit/3803da93cd8195f61df11de8ff3a062f4fff6b1a) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

## 8.1.19

### Patch Changes

- Updated dependencies [[`f26a67f`](https://github.com/workleap/wl-squide/commit/f26a67f80984c50aaf9b3b550a8e1f25edcbb43e)]:
  - @squide/core@7.0.0

## 8.1.18

### Patch Changes

- [#575](https://github.com/workleap/wl-squide/pull/575) [`9c91bd4`](https://github.com/workleap/wl-squide/commit/9c91bd47c5357a2b15b1fb0e984f81687a3b8b53) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bump dependencies

- Updated dependencies [[`9c91bd4`](https://github.com/workleap/wl-squide/commit/9c91bd47c5357a2b15b1fb0e984f81687a3b8b53)]:
  - @squide/core@6.1.15

## 8.1.17

### Patch Changes

- [#551](https://github.com/workleap/wl-squide/pull/551) [`0a1bbdd`](https://github.com/workleap/wl-squide/commit/0a1bbddc758dc805e980b224f2f7c73fbd69f84b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated workspace dependency specifiers to use ranged workspace versions in package.json files.

## 8.1.16

### Patch Changes

- [#518](https://github.com/workleap/wl-squide/pull/518) [`ebd4b88`](https://github.com/workleap/wl-squide/commit/ebd4b88b62e192c9d35dcb1ab640066d25a672a8) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

## 8.1.15

### Patch Changes

- [#493](https://github.com/workleap/wl-squide/pull/493) [`3689db0`](https://github.com/workleap/wl-squide/commit/3689db04642a919455d9f4703270c2d338c0c156) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`3689db0`](https://github.com/workleap/wl-squide/commit/3689db04642a919455d9f4703270c2d338c0c156)]:
  - @squide/core@6.1.14

## 8.1.14

### Patch Changes

- [#491](https://github.com/workleap/wl-squide/pull/491) [`9d150ae`](https://github.com/workleap/wl-squide/commit/9d150aea6530e54912333da3b3985fefac7c2487) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

## 8.1.13

### Patch Changes

- [#430](https://github.com/workleap/wl-squide/pull/430) [`cc3178b`](https://github.com/workleap/wl-squide/commit/cc3178b85212aba6570c42fb1bc7d552cc1fe998) Thanks [@github-actions](https://github.com/apps/github-actions)! - Updated dependencies to their latest versions.

- Updated dependencies [[`cc3178b`](https://github.com/workleap/wl-squide/commit/cc3178b85212aba6570c42fb1bc7d552cc1fe998)]:
  - @squide/core@6.1.13

## 8.1.12

### Patch Changes

- Updated dependencies [[`4001ae7`](https://github.com/workleap/wl-squide/commit/4001ae75f7aea8ee124ce831f69a1f55a342cef5)]:
  - @squide/core@6.1.12

## 8.1.11

### Patch Changes

- [#373](https://github.com/workleap/wl-squide/pull/373) [`f9138cc`](https://github.com/workleap/wl-squide/commit/f9138cc4bd0a1d175ad4bd7e695d1edd7fbe4c1c) Thanks [@alexasselin008](https://github.com/alexasselin008)! - Bumped dependencies

- Updated dependencies [[`f9138cc`](https://github.com/workleap/wl-squide/commit/f9138cc4bd0a1d175ad4bd7e695d1edd7fbe4c1c)]:
  - @squide/core@6.1.11

## 8.1.10

### Patch Changes

- [#369](https://github.com/workleap/wl-squide/pull/369) [`a7fc49e`](https://github.com/workleap/wl-squide/commit/a7fc49ed2b111189cc310100482c1fcf37cfad58) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`a7fc49e`](https://github.com/workleap/wl-squide/commit/a7fc49ed2b111189cc310100482c1fcf37cfad58)]:
  - @squide/core@6.1.10

## 8.1.9

### Patch Changes

- Updated dependencies [[`992dd28`](https://github.com/workleap/wl-squide/commit/992dd28ce8aa03559c556f24df4ebc9c3129c943)]:
  - @squide/core@6.1.9

## 8.1.8

### Patch Changes

- [#361](https://github.com/workleap/wl-squide/pull/361) [`0479f4b`](https://github.com/workleap/wl-squide/commit/0479f4bb0bf17282dbd19dba92b3ac097cf01614) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependency versions.

- Updated dependencies [[`0479f4b`](https://github.com/workleap/wl-squide/commit/0479f4bb0bf17282dbd19dba92b3ac097cf01614)]:
  - @squide/core@6.1.8

## 8.1.7

### Patch Changes

- [#352](https://github.com/workleap/wl-squide/pull/352) [`7bd7af5`](https://github.com/workleap/wl-squide/commit/7bd7af5a757912309704b9e93bf8ecf1388e6787) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bump dependency versions.

- Updated dependencies [[`7bd7af5`](https://github.com/workleap/wl-squide/commit/7bd7af5a757912309704b9e93bf8ecf1388e6787)]:
  - @squide/core@6.1.7

## 8.1.6

### Patch Changes

- [#347](https://github.com/workleap/wl-squide/pull/347) [`6354489`](https://github.com/workleap/wl-squide/commit/6354489117e9826291da71f977daae55a5c5484a) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped package versions.

- Updated dependencies [[`6354489`](https://github.com/workleap/wl-squide/commit/6354489117e9826291da71f977daae55a5c5484a)]:
  - @squide/core@6.1.6

## 8.1.5

### Patch Changes

- Updated dependencies [[`3be4070`](https://github.com/workleap/wl-squide/commit/3be4070d2d647804903b5cc01113e20d5d71cb11)]:
  - @squide/core@6.1.5

## 8.1.4

### Patch Changes

- [#339](https://github.com/workleap/wl-squide/pull/339) [`de6b333`](https://github.com/workleap/wl-squide/commit/de6b3335f538252bac9545d82c8f1218612eb923) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped packages version.

- Updated dependencies [[`de6b333`](https://github.com/workleap/wl-squide/commit/de6b3335f538252bac9545d82c8f1218612eb923)]:
  - @squide/core@6.1.4

## 8.1.3

### Patch Changes

- [#332](https://github.com/workleap/wl-squide/pull/332) [`eb933a7`](https://github.com/workleap/wl-squide/commit/eb933a72514ff3e01f5d3dafa17556e1a07471f6) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumpbed dependencies

- Updated dependencies [[`eb933a7`](https://github.com/workleap/wl-squide/commit/eb933a72514ff3e01f5d3dafa17556e1a07471f6)]:
  - @squide/core@6.1.3

## 8.1.2

### Patch Changes

- [#330](https://github.com/workleap/wl-squide/pull/330) [`09ffa31`](https://github.com/workleap/wl-squide/commit/09ffa3167a82182e7f7793615402ce8b6702f77b) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Bump versions to test OIDC publishing

- Updated dependencies [[`09ffa31`](https://github.com/workleap/wl-squide/commit/09ffa3167a82182e7f7793615402ce8b6702f77b)]:
  - @squide/core@6.1.2

## 8.1.1

### Patch Changes

- [#318](https://github.com/workleap/wl-squide/pull/318) [`6bf9a65`](https://github.com/workleap/wl-squide/commit/6bf9a65f222a6201655cf1ee525e94211aabe0b7) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependency versions.

- Updated dependencies [[`6bf9a65`](https://github.com/workleap/wl-squide/commit/6bf9a65f222a6201655cf1ee525e94211aabe0b7)]:
  - @squide/core@6.1.1

## 8.1.0

### Minor Changes

- [#313](https://github.com/workleap/wl-squide/pull/313) [`bea660b`](https://github.com/workleap/wl-squide/commit/bea660bf827dd123a52f6062a7be8865dc99055b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Hardened Honeycomb integration and added support for React Router relative paths.

### Patch Changes

- Updated dependencies [[`bea660b`](https://github.com/workleap/wl-squide/commit/bea660bf827dd123a52f6062a7be8865dc99055b)]:
  - @squide/core@6.1.0

## 8.0.0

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
  - @squide/core@6.0.0

## 7.3.0

### Minor Changes

- [#302](https://github.com/workleap/wl-squide/pull/302) [`e55c60b`](https://github.com/workleap/wl-squide/commit/e55c60b8e5a3c258a5a7d667ce990f73021f8e5d) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Improved the logging API.

### Patch Changes

- Updated dependencies [[`e55c60b`](https://github.com/workleap/wl-squide/commit/e55c60b8e5a3c258a5a7d667ce990f73021f8e5d)]:
  - @squide/core@5.7.0

## 7.2.0

### Minor Changes

- [#300](https://github.com/workleap/wl-squide/pull/300) [`8d3eae2`](https://github.com/workleap/wl-squide/commit/8d3eae2ee4dc0331f83047e3ef313c6abb15dc3f) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Improved the logging API.

### Patch Changes

- Updated dependencies [[`8d3eae2`](https://github.com/workleap/wl-squide/commit/8d3eae2ee4dc0331f83047e3ef313c6abb15dc3f)]:
  - @squide/core@5.6.0

## 7.1.0

### Minor Changes

- [#296](https://github.com/workleap/wl-squide/pull/296) [`a143988`](https://github.com/workleap/wl-squide/commit/a1439886931f773ff8e71fa8dd8b429108525717) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies.

### Patch Changes

- Updated dependencies [[`a143988`](https://github.com/workleap/wl-squide/commit/a1439886931f773ff8e71fa8dd8b429108525717)]:
  - @squide/core@5.5.0

## 7.0.7

### Patch Changes

- [#289](https://github.com/workleap/wl-squide/pull/289) [`ee6f7d5`](https://github.com/workleap/wl-squide/commit/ee6f7d52ff6afa8ac757770c89b39978c40a70bc) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fixed Honeycomb telemetry traces when data fetching fails and bumped dependencies versions.

- Updated dependencies [[`ee6f7d5`](https://github.com/workleap/wl-squide/commit/ee6f7d52ff6afa8ac757770c89b39978c40a70bc)]:
  - @squide/core@5.4.9

## 7.0.6

### Patch Changes

- [#271](https://github.com/workleap/wl-squide/pull/271) [`fdc2dc5`](https://github.com/workleap/wl-squide/commit/fdc2dc5acb7ebec0d3b22f1a29ff1801930f1f57) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies.

- Updated dependencies [[`fdc2dc5`](https://github.com/workleap/wl-squide/commit/fdc2dc5acb7ebec0d3b22f1a29ff1801930f1f57)]:
  - @squide/core@5.4.8

## 7.0.5

### Patch Changes

- [#269](https://github.com/workleap/wl-squide/pull/269) [`d3a3fa0`](https://github.com/workleap/wl-squide/commit/d3a3fa05fe75db24a128263e8a2df57233769298) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies.

- Updated dependencies [[`d3a3fa0`](https://github.com/workleap/wl-squide/commit/d3a3fa05fe75db24a128263e8a2df57233769298)]:
  - @squide/core@5.4.7

## 7.0.4

### Patch Changes

- [#256](https://github.com/workleap/wl-squide/pull/256) [`6c4ee56`](https://github.com/workleap/wl-squide/commit/6c4ee5624141a51d6eefd99dd053e81eb5b08e5c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Update dependencies versioning to the new Workleap's internal guidelines.

- Updated dependencies [[`6c4ee56`](https://github.com/workleap/wl-squide/commit/6c4ee5624141a51d6eefd99dd053e81eb5b08e5c)]:
  - @squide/core@5.4.6

## 7.0.3

### Patch Changes

- Updated dependencies [[`9429e98`](https://github.com/workleap/wl-squide/commit/9429e98382f054ed560297aa8a1e54caba40db4f)]:
  - @squide/core@5.4.5

## 7.0.2

### Patch Changes

- Updated dependencies [[`ddcb106`](https://github.com/workleap/wl-squide/commit/ddcb106a6b3522e09d1ab92c417725185ffc64e6)]:
  - @squide/core@5.4.4

## 7.0.1

### Patch Changes

- [#244](https://github.com/workleap/wl-squide/pull/244) [`5d13eb0`](https://github.com/workleap/wl-squide/commit/5d13eb038a724b499b820d7e1dc864c87954510b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies.

- Updated dependencies [[`5d13eb0`](https://github.com/workleap/wl-squide/commit/5d13eb038a724b499b820d7e1dc864c87954510b)]:
  - @squide/core@5.4.3

## 7.0.0

### Major Changes

- [#240](https://github.com/workleap/wl-squide/pull/240) [`9a85d23`](https://github.com/workleap/wl-squide/commit/9a85d23b03584e9d98c28d504f5cef3e62b298db) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to React Router v7.

## 6.4.4

### Patch Changes

- [#233](https://github.com/workleap/wl-squide/pull/233) [`84cf5d0`](https://github.com/workleap/wl-squide/commit/84cf5d071164465cfc8e8e1d15369d781eea8f3f) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Improve logging when pending routes are detected. The registered routes are now logged, as well as the pending routes.

## 6.4.3

### Patch Changes

- [#231](https://github.com/workleap/wl-squide/pull/231) [`3c6bce0`](https://github.com/workleap/wl-squide/commit/3c6bce0cd559d0b8517d644661b6fb2b818ab2f6) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Packages now includes source code and sourcemap.

- Updated dependencies [[`3c6bce0`](https://github.com/workleap/wl-squide/commit/3c6bce0cd559d0b8517d644661b6fb2b818ab2f6)]:
  - @squide/core@5.4.2

## 6.4.2

### Patch Changes

- [#225](https://github.com/workleap/wl-squide/pull/225) [`4eb46d6`](https://github.com/workleap/wl-squide/commit/4eb46d69283804a5809494f7275f9d447022a97d) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fixed an error message.

## 6.4.1

### Patch Changes

- [#221](https://github.com/workleap/wl-squide/pull/221) [`8411080`](https://github.com/workleap/wl-squide/commit/8411080dfd0df6d0eafb01888298154fa5e5d925) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fix deferred registrations.

- Updated dependencies [[`8411080`](https://github.com/workleap/wl-squide/commit/8411080dfd0df6d0eafb01888298154fa5e5d925)]:
  - @squide/core@5.4.1

## 6.4.0

### Minor Changes

- [#219](https://github.com/workleap/wl-squide/pull/219) [`25cb482`](https://github.com/workleap/wl-squide/commit/25cb482779ee280f3f7109de4607b92dcfeef7f3) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Now dispatching events to enable instrumentation packages for observability platforms.

### Patch Changes

- Updated dependencies [[`25cb482`](https://github.com/workleap/wl-squide/commit/25cb482779ee280f3f7109de4607b92dcfeef7f3)]:
  - @squide/core@5.4.0

## 6.3.0

### Minor Changes

- [#206](https://github.com/workleap/wl-squide/pull/206) [`8ee26fd`](https://github.com/workleap/wl-squide/commit/8ee26fd6ab7126bacf3dec900629fbd045dfd180) Thanks [@patricklafrance](https://github.com/patricklafrance)! - - Renamed a route definition `$name` option to `$id`.

  - Renamed the `registerRoute` `$parentName` option to `$parentId`.

  These changes should have been a major version but since Squide firefly v9 has been released a few days ago and no applications already migrated, it's include as part of v9 breaking changes.

### Patch Changes

- Updated dependencies [[`8ee26fd`](https://github.com/workleap/wl-squide/commit/8ee26fd6ab7126bacf3dec900629fbd045dfd180)]:
  - @squide/core@5.3.0

## 6.2.0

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
  - @squide/core@5.2.0

## 6.1.0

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
  - @squide/core@5.1.0

## 6.0.1

### Patch Changes

- [#191](https://github.com/workleap/wl-squide/pull/191) [`2b62c53`](https://github.com/workleap/wl-squide/commit/2b62c539b0f3123cb47475566181e0b446ea6b40) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated packages description.

- Updated dependencies [[`2b62c53`](https://github.com/workleap/wl-squide/commit/2b62c539b0f3123cb47475566181e0b446ea6b40)]:
  - @squide/core@5.0.1

## 6.0.0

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

## 5.0.0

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
  - @squide/core@4.0.0

## 4.1.3

### Patch Changes

- [#154](https://github.com/workleap/wl-squide/pull/154) [`e440515`](https://github.com/workleap/wl-squide/commit/e4405150a3c364fd4029c345399891614a434176) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated packages.

- Updated dependencies [[`e440515`](https://github.com/workleap/wl-squide/commit/e4405150a3c364fd4029c345399891614a434176)]:
  - @squide/core@3.4.0

## 4.1.2

### Patch Changes

- [#152](https://github.com/workleap/wl-squide/pull/152) [`d27fe71`](https://github.com/workleap/wl-squide/commit/d27fe717f899e395c3f01af86aac3e015159d719) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependency versions.

- Updated dependencies [[`d27fe71`](https://github.com/workleap/wl-squide/commit/d27fe717f899e395c3f01af86aac3e015159d719)]:
  - @squide/core@3.3.2

## 4.1.1

### Patch Changes

- Updated dependencies [[`d091846`](https://github.com/workleap/wl-squide/commit/d091846502bed6b783b69ab8eff7ae36d8e25449)]:
  - @squide/core@3.3.1

## 4.1.0

### Minor Changes

- [#148](https://github.com/workleap/wl-squide/pull/148) [`a448347`](https://github.com/workleap/wl-squide/commit/a4483478bb8b7ef1f24513244e8c2410bdb86bc1) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added a `resolveRouteSegments` function.

## 4.0.4

### Patch Changes

- [#144](https://github.com/workleap/wl-squide/pull/144) [`39d0bbe4`](https://github.com/workleap/wl-squide/commit/39d0bbe45902d54832e9aa8deb2c1949a2cf3c5f) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Internal cleanup.

- Updated dependencies [[`39d0bbe4`](https://github.com/workleap/wl-squide/commit/39d0bbe45902d54832e9aa8deb2c1949a2cf3c5f)]:
  - @squide/core@3.3.0

## 4.0.3

### Patch Changes

- [#137](https://github.com/workleap/wl-squide/pull/137) [`2f5946f9`](https://github.com/workleap/wl-squide/commit/2f5946f9c51740dc0d207d53085b143d9f1e407c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Improved the no custom 404 route handling.

## 4.0.2

### Patch Changes

- [#135](https://github.com/workleap/wl-squide/pull/135) [`8e73083`](https://github.com/workleap/wl-squide/commit/8e73083bb90a6f23495ac6a8dca0245862ee2c9a) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Internal changes to `useRouteMatch` and `useIsRouteProtected`.

## 4.0.1

### Patch Changes

- [#133](https://github.com/workleap/wl-squide/pull/133) [`1cda1be`](https://github.com/workleap/wl-squide/commit/1cda1be30779d1a1d5d2e21eac043baff20c0f7e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The `useIsRouteMatchProtected` hook now returns `true` when the location match an unregistered route.

- Updated dependencies [[`1cda1be`](https://github.com/workleap/wl-squide/commit/1cda1be30779d1a1d5d2e21eac043baff20c0f7e)]:
  - @squide/core@3.2.1

## 4.0.0

### Major Changes

- [#131](https://github.com/workleap/wl-squide/pull/131) [`7caa44b`](https://github.com/workleap/wl-squide/commit/7caa44ba81a97d0705caf2f56e6536ae285c920d) Thanks [@patricklafrance](https://github.com/patricklafrance)! - - To be consistent with the other API of Squide, the `useNavigationItems` hook now accept an object literal of options rather than an optional `menuId` argument.

  Before:

  ```tsx
  const items = useNavigationItems("my-custom-menu");
  ```

  Now:

  ```tsx
  const items = useNavigationItems({ menuId: "my-custom-menu" });
  ```

### Patch Changes

- Updated dependencies [[`7caa44b`](https://github.com/workleap/wl-squide/commit/7caa44ba81a97d0705caf2f56e6536ae285c920d)]:
  - @squide/core@3.2.0

## 3.0.2

### Patch Changes

- Updated dependencies [[`4c3b6f1`](https://github.com/workleap/wl-squide/commit/4c3b6f1929364844dda6c1190fc45c3b037e8df9)]:
  - @squide/core@3.1.1

## 3.0.1

### Patch Changes

- Updated dependencies [[`568255a`](https://github.com/workleap/wl-squide/commit/568255a50a519e7d19c8c2b03909559686cd24c4)]:
  - @squide/core@3.1.0

## 3.0.0

### Major Changes

- [#112](https://github.com/workleap/wl-squide/pull/112) [`a9dda1c`](https://github.com/workleap/wl-squide/commit/a9dda1c3b010f616556fc3313c1934e20a26bc11) Thanks [@patricklafrance](https://github.com/patricklafrance)! - - The `Runtime` class has been renamed to `ReactRouterRuntime`.
  - This package doesn't forward the `@squide/core` package exports anymore.

### Patch Changes

- Updated dependencies [[`a9dda1c`](https://github.com/workleap/wl-squide/commit/a9dda1c3b010f616556fc3313c1934e20a26bc11)]:
  - @squide/core@3.0.0

## 2.0.2

### Patch Changes

- [#103](https://github.com/workleap/wl-squide/pull/103) [`b72fca3`](https://github.com/workleap/wl-squide/commit/b72fca38385ddacbcd80376c9afd0c9485658d90) Thanks [@patricklafrance](https://github.com/patricklafrance)! - - The `completeLocalModuleRegistrations` function `data` argument is now required.
  - Internal cleanup
- Updated dependencies [[`b72fca3`](https://github.com/workleap/wl-squide/commit/b72fca38385ddacbcd80376c9afd0c9485658d90)]:
  - @squide/core@2.2.0

## 2.0.1

### Patch Changes

- Updated dependencies [[`1e77dca`](https://github.com/workleap/wl-squide/commit/1e77dcaf26660e42f2d5054b3fa1cd018c2ec009)]:
  - @squide/core@2.1.0

## 2.0.0

### Major Changes

- [#93](https://github.com/workleap/wl-squide/pull/93) [`d66a196`](https://github.com/workleap/wl-squide/commit/d66a196db9346803e1c996ef64089eda9aeff180) Thanks [@patricklafrance](https://github.com/patricklafrance)! - ### Addition

  - Added the `$visibility` field to the `Route` type. This new field indicates that the route doesn't depend on the initial global data (authenticated data) and can be rendered before that data is loaded. The accepted values are `public` and `protected`. By default, every route is `protected`.
  - Added the `$name` field to the `Route` type. This new field allow a nested route to be named so other routes can be configured to be nested under this route with the `parentName` option.
  - Added a `ManagedRoutes` placeholder, allowing the application to indicates where managed routes should be rendered. A managed route is a route that is neither hoisted or nested with a `parentPath` or `parentName` option.
  - Added the `useRouteMatch` and `useIsRouteMatchProtected` hooks.

  ### Updated

  - `registerRoutes` has been renamed to `registerRoute` and now only accepts a single route by call.
  - Moved the `hoist` option from the route definition to an option of `registerRoute`.

  Before:

  ```tsx
  registerRoute({
    hoist: true,
    path: "/foo",
    element: <div>Foo</div>,
  });
  ```

  After:

  ```tsx
  registerRoute(
    {
      path: "/foo",
      element: <div>Foo</div>,
    },
    {
      hoist: true,
    }
  );
  ```

  - Route indexes are now created for nested routes registered in a single block. Given the following registration block:

  ```tsx
  runtime.registerRoutes([
    {
      path: "/root",
      element: <div>Hello</div>,
      children: [
        {
          path: "/root/another-level",
          element: <div>You!</div>,
          children: [
            {
              path: "/root/another-level/deeply-nested-route",
              element: <div>Hello from nested!</div>,
            },
          ],
        },
      ],
    },
  ]);
  ```

  Before the changes, only an index for the `"/root"` route would have been created. This means that consumers could add nested routes under `"/root"` route with the `parentPath` option but couldn't nest routes under the `"/root/another-level"` and `"/root/another-level/deeply-nested-route"` with the `parentPath` option because there was no indexes for these routes.

  Now the following is possible:

  ```tsx
  runtime.registerRoutes(
    [
      {
        path: "/foo",
        element: <div>Hello</div>,
      },
    ],
    { parentPath: "/root/another-level" }
  );

  runtime.registerRoutes(
    [
      {
        path: "/foo",
        element: <div>Hello</div>,
      },
    ],
    { parentPath: "/root/another-level/deeply-nested-route" }
  );
  ```

  ### Removed

  - The `RootRoute` has been removed, there's now only a single `Route` type.
  - The `useHoistedRoutes` has been removed. Hoisting is now supported by default with the `hoist` option of the `registerRoute` function and the `ManagedRoutes` placeholder.

### Patch Changes

- Updated dependencies [[`d66a196`](https://github.com/workleap/wl-squide/commit/d66a196db9346803e1c996ef64089eda9aeff180)]:
  - @squide/core@2.0.0

## 1.1.1

### Patch Changes

- [#77](https://github.com/workleap/wl-squide/pull/77) [`5d3295c`](https://github.com/workleap/wl-squide/commit/5d3295cfdb98ce56b8878dcb1bb58fb3f6fac975) Thanks [@patricklafrance](https://github.com/patricklafrance)! - TBD

- Updated dependencies [[`5d3295c`](https://github.com/workleap/wl-squide/commit/5d3295cfdb98ce56b8878dcb1bb58fb3f6fac975)]:
  - @squide/core@1.1.1

## 1.1.0

### Minor Changes

- [#73](https://github.com/workleap/wl-squide/pull/73) [`5407086`](https://github.com/workleap/wl-squide/commit/5407086a98587901abe341360729f8fe972d8174) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added a new composable nested layouts feature

### Patch Changes

- Updated dependencies [[`5407086`](https://github.com/workleap/wl-squide/commit/5407086a98587901abe341360729f8fe972d8174)]:
  - @squide/core@1.1.0

## 1.0.2

### Patch Changes

- [#66](https://github.com/workleap/wl-squide/pull/66) [`1a419de`](https://github.com/workleap/wl-squide/commit/1a419de33e22af7af990984068ab864e5be8fd4b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - New release

- Updated dependencies [[`1a419de`](https://github.com/workleap/wl-squide/commit/1a419de33e22af7af990984068ab864e5be8fd4b)]:
  - @squide/core@1.0.2

## 1.0.1

### Patch Changes

- [#54](https://github.com/workleap/wl-squide/pull/54) [`1f0e967`](https://github.com/workleap/wl-squide/commit/1f0e96781513b262122fb8e47e10379caae0b731) Thanks [@ofrogon](https://github.com/ofrogon)! - Migrate project from GitHub organization

- Updated dependencies [[`1f0e967`](https://github.com/workleap/wl-squide/commit/1f0e96781513b262122fb8e47e10379caae0b731)]:
  - @squide/core@1.0.1

## 1.0.0

### Major Changes

- [#30](https://github.com/workleap/wl-squide/pull/30) [`edcd948`](https://github.com/workleap/wl-squide/commit/edcd948fa942a36fa77b05459722e91fa2f80f11) Thanks [@patricklafrance](https://github.com/patricklafrance)! - First stable release of @squide

### Patch Changes

- Updated dependencies [[`edcd948`](https://github.com/workleap/wl-squide/commit/edcd948fa942a36fa77b05459722e91fa2f80f11)]:
  - @squide/core@1.0.0

## 0.0.1

### Patch Changes

- [#20](https://github.com/workleap/wl-squide/pull/20) [`1c3e332`](https://github.com/workleap/wl-squide/commit/1c3e3321ba2f54558f8b10b934d0defa8156ae29) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Testing changeset configuration

- Updated dependencies [[`1c3e332`](https://github.com/workleap/wl-squide/commit/1c3e3321ba2f54558f8b10b934d0defa8156ae29)]:
  - @squide/core@0.0.1
