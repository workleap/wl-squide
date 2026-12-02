---
"@squide/core": patch
---

Replaced `Object.groupBy` with a `Map` in `ModuleManager.registerModules`.

`Object.groupBy` requires Chrome/Edge 117, Firefox 119 or Safari 17.4, and the call runs during bootstrap, so an older browser rendered a blank page. Consumers don't polyfill `node_modules` by default, and the workaround of adding `@squide` to the bundler's `source.include` also sends Squide's `dist` through every other application-side transform, such as React Compiler.
