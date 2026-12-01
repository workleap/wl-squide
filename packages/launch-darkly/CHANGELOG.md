# @squide/launch-darkly

## 1.1.6

### Patch Changes

- [#820](https://github.com/workleap/wl-squide/pull/820) [`410c08e`](https://github.com/workleap/wl-squide/commit/410c08e09f22a0b4cb222d94c6d20b6068456b73) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

## 1.1.5

### Patch Changes

- [#809](https://github.com/workleap/wl-squide/pull/809) [`3d3126b`](https://github.com/workleap/wl-squide/commit/3d3126b70f730f9a25613a561f8fa98f5dea67c4) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`3d3126b`](https://github.com/workleap/wl-squide/commit/3d3126b70f730f9a25613a561f8fa98f5dea67c4)]:
  - @squide/core@7.6.6

## 1.1.4

### Patch Changes

- [#803](https://github.com/workleap/wl-squide/pull/803) [`2f95cdd`](https://github.com/workleap/wl-squide/commit/2f95cdd3723cbbafe3385ff5ff8b8714fa8a01e5) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The package is now published from the protected `npm-publish` GitHub environment with npm Trusted Publishing. The code of the package did not change.
- Updated dependencies [[`2f95cdd`](https://github.com/workleap/wl-squide/commit/2f95cdd3723cbbafe3385ff5ff8b8714fa8a01e5)]:
  - @squide/core@7.6.5

## 1.1.3

### Patch Changes

- [#789](https://github.com/workleap/wl-squide/pull/789) [`af471d7`](https://github.com/workleap/wl-squide/commit/af471d7eefbaafaa81bec4c0b364456229c2d82d) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`af471d7`](https://github.com/workleap/wl-squide/commit/af471d7eefbaafaa81bec4c0b364456229c2d82d)]:
  - @squide/core@7.6.4

## 1.1.2

### Patch Changes

- [#762](https://github.com/workleap/wl-squide/pull/762) [`e5e03be`](https://github.com/workleap/wl-squide/commit/e5e03bebd4829c559128c539d7db6448f5bdc47e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.
- Updated dependencies [[`e5e03be`](https://github.com/workleap/wl-squide/commit/e5e03bebd4829c559128c539d7db6448f5bdc47e)]:
  - @squide/core@7.6.3

## 1.1.1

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

## 1.1.0

### Minor Changes

- [#713](https://github.com/workleap/wl-squide/pull/713) [`469672b`](https://github.com/workleap/wl-squide/commit/469672b9cbaa0b7d8892ae30f4642986b70f6ca7) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Aligned the listener registration methods on the `register…Listener` / `remove…Listener` naming used by `ModuleManager`, `Runtime` and `i18nextPlugin`. The previous names are kept as deprecated aliases, the behavior is identical:
  
  - `MswState.addMswReadyListener` is deprecated in favor of `registerMswReadyListener`.
  - `FeatureFlagSetSnapshot.addSnapshotChangedListener` is deprecated in favor of `registerSnapshotChangedListener`.
  
  The event bus `addListener` / `removeListener` methods are unchanged.

### Patch Changes

- Updated dependencies [[`469672b`](https://github.com/workleap/wl-squide/commit/469672b9cbaa0b7d8892ae30f4642986b70f6ca7)]:
  - @squide/core@7.6.0

## 1.0.17

### Patch Changes

- [#706](https://github.com/workleap/wl-squide/pull/706) [`d37944e`](https://github.com/workleap/wl-squide/commit/d37944e0a82a459196ee08fb7bdea1bcf153d84c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.
- Updated dependencies [[`d37944e`](https://github.com/workleap/wl-squide/commit/d37944e0a82a459196ee08fb7bdea1bcf153d84c)]:
  - @squide/core@7.5.1

## 1.0.16

### Patch Changes

- [#639](https://github.com/workleap/wl-squide/pull/639) [`9ad83bb`](https://github.com/workleap/wl-squide/commit/9ad83bb34e71d64e76b7f2a390f4da3ef2ebcf87) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.

- Updated dependencies [[`9ad83bb`](https://github.com/workleap/wl-squide/commit/9ad83bb34e71d64e76b7f2a390f4da3ef2ebcf87)]:
  - @squide/core@7.1.1

## 1.0.15

### Patch Changes

- [#603](https://github.com/workleap/wl-squide/pull/603) [`1fb3adb`](https://github.com/workleap/wl-squide/commit/1fb3adb99bd9573b6029852887f440deb88ca6f2) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`1fb3adb`](https://github.com/workleap/wl-squide/commit/1fb3adb99bd9573b6029852887f440deb88ca6f2)]:
  - @squide/core@7.0.1

## 1.0.14

### Patch Changes

- [#590](https://github.com/workleap/wl-squide/pull/590) [`3803da9`](https://github.com/workleap/wl-squide/commit/3803da93cd8195f61df11de8ff3a062f4fff6b1a) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

## 1.0.13

### Patch Changes

- Updated dependencies [[`f26a67f`](https://github.com/workleap/wl-squide/commit/f26a67f80984c50aaf9b3b550a8e1f25edcbb43e)]:
  - @squide/core@7.0.0

## 1.0.12

### Patch Changes

- [#584](https://github.com/workleap/wl-squide/pull/584) [`d2a0d22`](https://github.com/workleap/wl-squide/commit/d2a0d22ddbe437767e909f75b94a591b5bfdf547) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fix a race condition when using withFeatureFlagsOverrideDecorator.

## 1.0.11

### Patch Changes

- [#575](https://github.com/workleap/wl-squide/pull/575) [`9c91bd4`](https://github.com/workleap/wl-squide/commit/9c91bd47c5357a2b15b1fb0e984f81687a3b8b53) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bump dependencies

- Updated dependencies [[`9c91bd4`](https://github.com/workleap/wl-squide/commit/9c91bd47c5357a2b15b1fb0e984f81687a3b8b53)]:
  - @squide/core@6.1.15

## 1.0.10

### Patch Changes

- [#551](https://github.com/workleap/wl-squide/pull/551) [`0a1bbdd`](https://github.com/workleap/wl-squide/commit/0a1bbddc758dc805e980b224f2f7c73fbd69f84b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated workspace dependency specifiers to use ranged workspace versions in package.json files.

## 1.0.9

### Patch Changes

- [#493](https://github.com/workleap/wl-squide/pull/493) [`3689db0`](https://github.com/workleap/wl-squide/commit/3689db04642a919455d9f4703270c2d338c0c156) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`3689db0`](https://github.com/workleap/wl-squide/commit/3689db04642a919455d9f4703270c2d338c0c156)]:
  - @squide/core@6.1.14

## 1.0.8

### Patch Changes

- [#491](https://github.com/workleap/wl-squide/pull/491) [`9d150ae`](https://github.com/workleap/wl-squide/commit/9d150aea6530e54912333da3b3985fefac7c2487) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

## 1.0.7

### Patch Changes

- [#430](https://github.com/workleap/wl-squide/pull/430) [`cc3178b`](https://github.com/workleap/wl-squide/commit/cc3178b85212aba6570c42fb1bc7d552cc1fe998) Thanks [@github-actions](https://github.com/apps/github-actions)! - Updated dependencies to their latest versions.

- Updated dependencies [[`cc3178b`](https://github.com/workleap/wl-squide/commit/cc3178b85212aba6570c42fb1bc7d552cc1fe998)]:
  - @squide/core@6.1.13

## 1.0.6

### Patch Changes

- Updated dependencies [[`4001ae7`](https://github.com/workleap/wl-squide/commit/4001ae75f7aea8ee124ce831f69a1f55a342cef5)]:
  - @squide/core@6.1.12

## 1.0.5

### Patch Changes

- [#373](https://github.com/workleap/wl-squide/pull/373) [`f9138cc`](https://github.com/workleap/wl-squide/commit/f9138cc4bd0a1d175ad4bd7e695d1edd7fbe4c1c) Thanks [@alexasselin008](https://github.com/alexasselin008)! - - `InMemoryLaunchDarklyClient` now support updating feature flags at runtime via `setFeatureFlags` methods.
  - `InMemoryLaunchDarklyClient` now automatically notifies subscribers of feature flag changes using `LaunchDarklyClientNotifier`.
  - Added `LocalStorageLaunchDarklyClient`, an implementation that persist feature flags to the local storage.
  - Bumped dependencies.
- Updated dependencies [[`f9138cc`](https://github.com/workleap/wl-squide/commit/f9138cc4bd0a1d175ad4bd7e695d1edd7fbe4c1c)]:
  - @squide/core@6.1.11

## 1.0.4

### Patch Changes

- [#369](https://github.com/workleap/wl-squide/pull/369) [`a7fc49e`](https://github.com/workleap/wl-squide/commit/a7fc49ed2b111189cc310100482c1fcf37cfad58) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`a7fc49e`](https://github.com/workleap/wl-squide/commit/a7fc49ed2b111189cc310100482c1fcf37cfad58)]:
  - @squide/core@6.1.10

## 1.0.3

### Patch Changes

- Updated dependencies [[`992dd28`](https://github.com/workleap/wl-squide/commit/992dd28ce8aa03559c556f24df4ebc9c3129c943)]:
  - @squide/core@6.1.9

## 1.0.2

### Patch Changes

- [#361](https://github.com/workleap/wl-squide/pull/361) [`0479f4b`](https://github.com/workleap/wl-squide/commit/0479f4bb0bf17282dbd19dba92b3ac097cf01614) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependency versions.

- Updated dependencies [[`0479f4b`](https://github.com/workleap/wl-squide/commit/0479f4bb0bf17282dbd19dba92b3ac097cf01614)]:
  - @squide/core@6.1.8

## 1.0.1

### Patch Changes

- [#355](https://github.com/workleap/wl-squide/pull/355) [`dbbead1`](https://github.com/workleap/wl-squide/commit/dbbead1573c115e553fabbe4fc8b61a9ff929d35) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fix publication.

## 1.0.0

### Major Changes

- [#352](https://github.com/workleap/wl-squide/pull/352) [`7bd7af5`](https://github.com/workleap/wl-squide/commit/7bd7af5a757912309704b9e93bf8ecf1388e6787) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Initial release.

### Patch Changes

- Updated dependencies [[`7bd7af5`](https://github.com/workleap/wl-squide/commit/7bd7af5a757912309704b9e93bf8ecf1388e6787)]:
  - @squide/core@6.1.7
