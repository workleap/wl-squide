---
"@squide/firefly": patch
"@squide/react-router": patch
"@squide/env-vars": patch
---

Fixed the hooks that broke when an application compiles Squide with React Compiler.

- The application rendered a blank page when the MSW plugin or the LaunchDarkly plugin was not registered. The compiler read `runtime.mswState` and `runtime.featureFlagSetSnapshot` while rendering, ahead of the `isMswEnabled` and `isLaunchDarklyEnabled` checks, and both getters throw without their plugin.
- The deferred registrations were not updated when the feature flags changed. `useDeferredRegistrations` now reads the feature flags timestamp from the `AppRouter` state instead of the runtime store.
- The navigation items were not rendered again when the deferred registrations were updated. The compiler cached the result of `useNavigationItems` and `useNavigationItemsByMenu` for as long as the runtime instance stayed the same. These hooks, and `useEnvironmentVariables` which had the same problem, are now excluded from the compiler with the `"use no memo"` directive.

Squide is still published uncompiled, and nothing changes for an application that does not compile it. The tests of the packages with React hooks now also run on a source compiled with React Compiler.
