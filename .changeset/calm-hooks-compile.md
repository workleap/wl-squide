---
"@squide/firefly": patch
---

Fixed two hooks that broke when an application compiles Squide with React Compiler.

- The application rendered a blank page when the MSW plugin or the LaunchDarkly plugin was not registered. The compiler read `runtime.mswState` and `runtime.featureFlagSetSnapshot` while rendering, ahead of the `isMswEnabled` and `isLaunchDarklyEnabled` checks, and both getters throw without their plugin.
- The deferred registrations were not updated when the feature flags changed. `useDeferredRegistrations` now reads the feature flags timestamp from the `AppRouter` state instead of the runtime store.

Squide is still published uncompiled. Its tests now also run on a source compiled with React Compiler.
