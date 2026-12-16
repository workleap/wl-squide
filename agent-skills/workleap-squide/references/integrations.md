# Squide Integrations Reference

## Table of Contents
- [TanStack Query](#tanstack-query)
- [MSW](#msw-mock-service-worker)
- [LaunchDarkly](#launchdarkly)
- [Honeycomb](#honeycomb)
- [i18next](#i18next)
- [Storybook](#storybook)
- [Logging](#logging-with-workleaplogging)

## TanStack Query

### Setup

```tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

root.render(
    <FireflyProvider runtime={runtime}>
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    </FireflyProvider>
);
```

### DevTools (Development Only)

```tsx
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

root.render(
    <FireflyProvider runtime={runtime}>
        <QueryClientProvider client={queryClient}>
            <App />
            <ReactQueryDevtools />
        </QueryClientProvider>
    </FireflyProvider>
);
```

### Page Data with Suspense

```tsx
// Layout with Suspense
export function RootLayout() {
    return (
        <>
            <nav>{navigationElements}</nav>
            <Suspense fallback={<div>Loading...</div>}>
                <Outlet />
            </Suspense>
        </>
    );
}

// Page component
import { useSuspenseQuery } from "@tanstack/react-query";

function Page() {
    const { data } = useSuspenseQuery({
        queryKey: ["/api/data"],
        queryFn: async () => {
            const response = await fetch("/api/data");
            return response.json();
        }
    });

    return <div>{data.content}</div>;
}
```

## MSW (Mock Service Worker)

### Initialize

```bash
pnpx msw init ./public
```

### Create Start Function

```ts
// mocks/browser.ts
import type { RequestHandler } from "msw";
import { setupWorker } from "msw/browser";

export async function startMsw(handlers: RequestHandler[]) {
    const worker = setupWorker(...handlers);
    await worker.start({ onUnhandledFrame: "bypass" });
}
```

### Configure Runtime

```tsx
const runtime = initializeFirefly({
    useMsw: !!process.env.USE_MSW,
    localModules: [registerHost],
    startMsw: async x => {
        return (await import("./mocks/browser.ts")).startMsw(x.requestHandlers);
    }
});
```

Define `process.env.USE_MSW` in the development and build Rsbuild configs. An undefined `process.env` variable throws in the browser:

```ts
// rsbuild.dev.ts and rsbuild.build.ts
source: {
    define: {
        "process.env.USE_MSW": JSON.stringify(process.env.USE_MSW === "true")
    }
}
```

### Register Handlers in Module

```tsx
// Always use dynamic import
export const register: ModuleRegisterFunction<FireflyRuntime> = async runtime => {
    if (runtime.isMswEnabled) {
        const { requestHandlers } = await import("./mocks/handlers.ts");
        runtime.registerRequestHandlers(requestHandlers);
    }
};

// mocks/handlers.ts
import { HttpResponse, http, type HttpHandler } from "msw";

export const requestHandlers: HttpHandler[] = [
    http.get("/api/data", () => {
        return HttpResponse.json({ message: "Hello" });
    })
];
```

### MswPlugin (lower-level API)

For advanced cases where the higher-level `useMsw`/`startMsw` options on `initializeFirefly` are not enough, `MswPlugin` can be registered directly. Prefer the `initializeFirefly` options for standard setups.

```ts
import { FireflyRuntime, MswPlugin } from "@squide/firefly";

const runtime = new FireflyRuntime({
    plugins: [x => new MswPlugin(x)]
});
```

With an initial state:

```ts
import { FireflyRuntime, MswPlugin, MswState } from "@squide/firefly";

const runtime = new FireflyRuntime({
    plugins: [x => new MswPlugin(x, {
        state: new MswState({ isReady: true })
    })]
});
```

> For more module registration patterns including higher-order registration and deferred registration with MSW, see `references/patterns.md`.

## LaunchDarkly

### Initialize Client

```ts
import { initialize as initializeLaunchDarkly } from "launchdarkly-js-client-sdk";

const ldClient = initializeLaunchDarkly(
    "your-client-id",
    { kind: "user", anonymous: true },
    { streaming: true }  // Important for real-time updates
);

await ldClient.waitForInitialization(5);
```

### Configure Runtime

Pass the LaunchDarkly client directly to `initializeFirefly` (or `FireflyRuntime`):

```ts
import { initializeFirefly } from "@squide/firefly";

const runtime = initializeFirefly({
    launchDarklyClient: ldClient
});
```

Alternatively, using the `LaunchDarklyPlugin` directly (lower-level approach, use with `FireflyRuntime`):

Signature: `new LaunchDarklyPlugin(runtime, launchDarklyClient, options?: { featureFlagSetSnapshot? })`. The client must already be initialized and ready.

```ts
import { FireflyRuntime, LaunchDarklyPlugin } from "@squide/firefly";

const runtime = new FireflyRuntime({
    plugins: [x => new LaunchDarklyPlugin(x, ldClient)]
});
```

### Use Feature Flags

```tsx
// In React components
import { useFeatureFlag } from "@squide/firefly";
const isEnabled = useFeatureFlag("feature-key", false);

// Get all feature flags (memoized, stable reference until flags change)
import { useFeatureFlags } from "@squide/firefly";
const flags = useFeatureFlags();

// Get the LaunchDarkly client instance
import { useLaunchDarklyClient } from "@squide/firefly";
const client = useLaunchDarklyClient();

// In non-React code
import { getFeatureFlag } from "@squide/firefly";
const isEnabled = getFeatureFlag(ldClient, "feature-key", false);

// In deferred registrations
return (deferredRuntime, data) => {
    if (deferredRuntime.getFeatureFlag("show-feature")) {
        deferredRuntime.registerNavigationItem({ ... });
    }
};
```

### TypeScript Augmentation (FeatureFlags Interface)

Create a type declaration file to get type-safe feature flags:

```ts
// types/feature-flags.d.ts
import "@squide/firefly";

declare module "@squide/firefly" {
    interface FeatureFlags {
        "feature-key": boolean;
        "another-feature": string;
    }
}
```

Then reference it in your `tsconfig.json`:

```json
{
    "compilerOptions": {
        "types": ["./types/feature-flags.d.ts"]
    }
}
```

Every **other** project evaluating those flags must reference the declaring project's file as well, otherwise the augmentation is invisible to it:

```json
{
    "compilerOptions": {
        "types": ["../another-project/types/feature-flags.d.ts"]
    }
}
```

### FeatureFlagSetSnapshot

A class that tracks and memoizes feature flags, returning a stable object reference until flags change:

```ts
import { FeatureFlagSetSnapshot } from "@squide/firefly";

const snapshot = new FeatureFlagSetSnapshot(ldClient);

// Get current flags
const flags = snapshot.value;

// Listen for changes
snapshot.registerSnapshotChangedListener((newSnapshot, changes) => {
    console.log("Flags changed:", changes);
});

// Remove listener
snapshot.removeSnapshotChangedListener(listener);
```

### Testing with InMemoryLaunchDarklyClient

An in-memory client for testing without connecting to LaunchDarkly. Signature: `new InMemoryLaunchDarklyClient(featureFlags, options?: { context?, notifier? })`. It implements every base method of the LaunchDarkly SDK client, plus `setFeatureFlags`.

```tsx
import { InMemoryLaunchDarklyClient, LaunchDarklyPlugin } from "@squide/firefly";
import { FireflyRuntime } from "@squide/firefly";

const featureFlags = {
    "feature-key": true,
    "another-feature": "value"
};

const ldClient = new InMemoryLaunchDarklyClient(featureFlags);

const runtime = new FireflyRuntime({
    plugins: [x => new LaunchDarklyPlugin(x, ldClient)]
});

// Update flags at runtime
ldClient.setFeatureFlags({
    "feature-key": false,
    "another-feature": "new-value"
});
```

With custom context (the default context is `{ kind: "user", anonymous: true }`):

```ts
const ldClient = new InMemoryLaunchDarklyClient(featureFlags, {
    context: {
        kind: "multi",
        user: { key: "user-123", name: "Sandy" },
        org: { key: "org-456", name: "Acme Inc" }
    }
});
```

### LocalStorageLaunchDarklyClient

A client that persists feature flags to localStorage. Create it with the `createLocalStorageLaunchDarklyClient` factory — signature: `createLocalStorageLaunchDarklyClient(defaultValues, options?: { localStorageKey?, context?, notifier? })`. The local storage is immediately initialized with `defaultValues`.

```ts
import { createLocalStorageLaunchDarklyClient, LaunchDarklyPlugin, FireflyRuntime } from "@squide/firefly";

const defaultFeatureFlags = {
    "feature-key": true,
    "another-feature": "default"
};

const ldClient = createLocalStorageLaunchDarklyClient(defaultFeatureFlags);

const runtime = new FireflyRuntime({
    plugins: [x => new LaunchDarklyPlugin(x, ldClient)]
});

// Update flags (persisted to localStorage)
ldClient.setFeatureFlags({
    "feature-key": false
});
```

With custom storage key:

```ts
const ldClient = createLocalStorageLaunchDarklyClient(defaultFeatureFlags, {
    localStorageKey: "my-app-flags"
});
```

### isEditableLaunchDarklyClient

Check if a client supports runtime flag modification:

```tsx
import { isEditableLaunchDarklyClient, useFeatureFlag, useLaunchDarklyClient } from "@squide/firefly";
import { useCallback } from "react";

function FeatureFlagToggle() {
    const enabled = useFeatureFlag("show-characters", false);
    const ldClient = useLaunchDarklyClient();

    const handleToggle = useCallback(() => {
        if (isEditableLaunchDarklyClient(ldClient)) {
            ldClient.setFeatureFlags({
                "show-characters": !enabled
            });
        }
    }, [enabled, ldClient]);

    return (
        <button onClick={handleToggle} disabled={!isEditableLaunchDarklyClient(ldClient)}>
            Toggle Feature
        </button>
    );
}
```

## Honeycomb

### Setup with @workleap/telemetry

```tsx
import { initializeTelemetry } from "@workleap/telemetry/react";

const telemetryClient = initializeTelemetry({
    honeycomb: {
        namespace: "my-app",
        serviceName: "my-service",
        apiServiceUrls: [/.+/g],
        options: {
            proxy: "https://my-proxy.com"
        }
    }
});

const runtime = initializeFirefly({
    honeycombInstrumentationClient: telemetryClient.honeycomb
});
```

### Set Custom Attributes

```tsx
import { useHoneycombInstrumentationClient } from "@workleap/telemetry/react";

function BootstrappingRoute() {
    const [session] = useProtectedDataQueries([...]);
    const honeycomb = useHoneycombInstrumentationClient();

    useEffect(() => {
        if (session) {
            honeycomb.setGlobalSpanAttributes({
                "app.user_id": session.userId,
                "app.tenant_id": session.tenantId
            });
        }
    }, [session]);
}
```

## i18next

### Setup Plugin

Signature: `new i18nextPlugin(runtime, supportedLanguages, fallbackLanguage, queryStringKey, options?: { detection? })`. Always call `detectUserLanguage()` immediately after creating the instance.

Register the plugin through `initializeFirefly` — an application should never instantiate `FireflyRuntime` itself:

```ts
import { initializeFirefly } from "@squide/firefly";
import { i18nextPlugin } from "@squide/i18next";

const runtime = initializeFirefly({
    localModules: [registerHost],
    plugins: [x => {
        // Supported languages, fallback language, then the querystring parameter to detect the language from.
        const plugin = new i18nextPlugin(x, ["en-US", "fr-CA"], "en-US", "language");

        // Always detect the user language early on.
        plugin.detectUserLanguage();

        return plugin;
    }]
});
```

`new FireflyRuntime({ plugins: [...] })` accepts the same factory, but reserve it for tests and other headless scenarios.

Detection order defaults to querystring, then the navigator language settings, then the fallback language. Override it with the `detection` option (any [i18next-browser-languagedetector](https://github.com/i18next/i18next-browser-languageDetector#detector-options) option):

```ts
const plugin = new i18nextPlugin(x, ["en-US", "fr-CA"], "en-US", "language", {
    detection: {
        order: ["querystring", "localStorage", "navigator"],
        lookupLocalStorage: "my-local-storage-key"
    }
});
```

### Plugin Members

| Member | Description |
|--------|-------------|
| `registerInstance(key, instance, options?)` | Associate an i18next instance with a key. A lazy instance (`options.loadResources`) **must be registered from a module's `register()` function**: it throws once the modules are registered (so never from a deferred registration function). A static instance can be registered at any time. `options.loadResources` enables per-language lazy loading (see below) |
| `getInstance(key)` | Retrieve an instance; throws if no instance matches the key |
| `currentLanguage` | The current language; throws if the language was never detected nor changed |
| `detectUserLanguage()` | Detect the user language, falling back to `fallbackLanguage` |
| `changeLanguage(language): Promise<void>` | Change the language of every registered instance; throws when the language is not in `supportedLanguages`. With static resources the switch is synchronous and the call doesn't need to be awaited. With lazy instances, the promise resolves once the resources of the language are loaded and the switch is done, and rejects with `I18nextResourcesLoadError` on a failed load (language unchanged) |
| `registerLanguageChangedListener(listener)` / `removeLanguageChangedListener(listener)` | Subscribe to language changes |
| `isReady()` / `registerReadyListener(listener)` / `removeReadyListener(listener)` | The optional `Plugin` ready members: `useIsBootstrapping()` stays `true` until the resources of the current language are loaded into every lazy instance |

Prefer `getI18nextPlugin(runtime)` over `runtime.getPlugin(i18nextPluginName) as i18nextPlugin`.

Failure reporting: every failed load is logged, dispatched on the event bus as `I18nextResourcesLoadFailedEvent` (`{ key, language, error }`) and, when triggered by `changeLanguage`, rejected as an `I18nextResourcesLoadError` (`key`, `language`, `cause`; test with `isI18nextResourcesLoadError(error)`). A failed load never blocks rendering: the instance shows the resource keys, the plugin doesn't load the `fallbackLng` resources.

### Register i18next Instance

Because of how i18next works internally, **each module — including the host application — must create its own i18next instance**. The `i18nextPlugin` instance synchronizes the language changes across every registered instance.

```ts
import { getI18nextPlugin } from "@squide/i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const plugin = getI18nextPlugin(runtime);

const instance = i18n
    .createInstance()
    .use(initReactI18next);

instance.init({
    lng: plugin.currentLanguage,
    resources: {
        "en-US": resourcesEn,
        "fr-CA": resourcesFr
    }
});

plugin.registerInstance("an-instance-key", instance);
```

### Lazy-Load Resources per Language

Static resources land in the initial chunk for every supported language. To ship only the active language, initialize the instance with an empty `resources` object and provide a `loadResources` function when registering it. The function receives a language and resolves to a map of namespace to resource bundle, the same shape as a single language entry of the i18next `resources` option. The plugin loads the detected language when the instance is registered, then any other language before switching to it, and `useIsBootstrapping()` stays `true` until the resources of the current language are loaded. A lazy instance must be registered from a module's `register()` function: once the modules are registered, `registerInstance` throws.

```ts
import { getI18nextPlugin, type LoadResourcesFunction } from "@squide/i18next";

// Each dynamic import becomes a chunk.
const loadResources: LoadResourcesFunction = async language => {
    const module = await import(`./locales/${language}.json`, { with: { type: "json" } });

    return module.default;
};

const instance = i18n.createInstance().use(initReactI18next);

instance.init({
    lng: plugin.currentLanguage,
    // A lazy instance must be initialized with an empty "resources" object: i18next then initializes
    // synchronously and creates the store that the plugin fills with the loaded bundles.
    resources: {}
});

plugin.registerInstance("an-instance-key", instance, { loadResources });
```

**Align the detected language with the preferred language.** The modules register before any global data is fetched, so the plugin loads the resources of the language detected at bootstrapping (querystring, navigator language or fallback) when an instance is registered. The user preferred language is only known once the session is loaded, and the switch then downloads its resources before the first protected page renders. When the detected language differs from the preferred language, **both languages are downloaded**. To make them match for every returning user, persist the preferred language in the local storage once the session is loaded, and detect it before the navigator language by adding the `localStorage` source to the detection order:

```ts
// Plugin factory: detect the persisted preference before the navigator language. The querystring still wins.
const plugin = new i18nextPlugin(x, ["en-US", "fr-CA"], "en-US", "language", {
    detection: {
        order: ["querystring", "localStorage", "navigator"],
        lookupLocalStorage: "preferred-language"
    }
});

// BootstrappingRoute effect: persist the preference for the next visit, then switch.
useEffect(() => {
    if (session) {
        localStorage.setItem("preferred-language", session.user.preferredLanguage);

        changeLanguage(session.user.preferredLanguage);
    }
}, [session, changeLanguage]);
```

### Use in Components

```tsx
import { useI18nextInstance, useCurrentLanguage, useChangeLanguage } from "@squide/i18next";

function LanguageSwitcher() {
    const currentLanguage = useCurrentLanguage();
    const changeLanguage = useChangeLanguage();

    return (
        <select
            value={currentLanguage}
            onChange={e => changeLanguage(e.target.value)}
        >
            <option value="en-US">English</option>
            <option value="fr-CA">French</option>
        </select>
    );
}
```

### Apply a Backend "Preferred Language" Setting

The displayed language is usually derived from a per-user setting stored remotely, which the frontend only learns about once the session is loaded. The strategy is:

1. Use the language detected at bootstrapping (`detectUserLanguage()`) for anonymous users.
2. Once the session is loaded, switch to the preferred language it carries.

```tsx
import { AppRouter, useIsBootstrapping, useProtectedDataQueries } from "@squide/firefly";
import { useChangeLanguage } from "@squide/i18next";
import { useEffect } from "react";
import { Outlet } from "react-router";

function BootstrappingRoute() {
    const [session] = useProtectedDataQueries(
        [getSessionQuery],
        error => isApiError(error) && error.status === 401
    );

    const changeLanguage = useChangeLanguage();

    useEffect(() => {
        if (session) {
            changeLanguage(session.user.preferredLanguage);
        }
    }, [session, changeLanguage]);

    if (useIsBootstrapping()) {
        return <div>Loading...</div>;
    }

    return <Outlet />;
}
```

The same effect works with lazy-loaded resources: `useIsBootstrapping()` stays `true` while the preferred language downloads, so the first protected page renders in the preferred language. Read the detected-versus-preferred language limitation in "Lazy-Load Resources per Language" above before adopting lazy loading.

### Localized Navigation Labels

```tsx
import { I18nextNavigationItemLabel } from "@squide/i18next";

runtime.registerNavigationItem({
    $id: "home",
    $label: <I18nextNavigationItemLabel i18next={i18nextInstance} resourceKey="nav.home" />,
    to: "/"
});
```

### Use the Trans Component

For interpolation scenarios, pair `Trans` with the instance returned by `useI18nextInstance`:

```tsx
import { useI18nextInstance } from "@squide/i18next";
import { Trans, useTranslation } from "react-i18next";

const instance = useI18nextInstance("an-instance-key");
const { t } = useTranslation("a-namespace", { i18n: instance });

return <Trans i18n={instance} i18nKey="a-key" t={t} />;
```

The `t` function can be omitted by including the namespace in `i18nKey`:

```tsx
return <Trans i18n={instance} i18nKey="a-namespace:a-key" />;
```

## Storybook

> For component API signatures (`FireflyDecorator`, `withFireflyDecorator`, `withFeatureFlagsOverrideDecorator`, `initializeFireflyForStorybook`), see `references/components.md`.

### Register the MSW addon

Squide runtimes created for Storybook enable MSW by default, so the Storybook application must register the MSW addon once, globally. Install the packages in the Storybook application (`pnpm add msw msw-storybook-addon`) and in each project holding stories (`pnpm add @squide/firefly-storybook`).

```tsx
// .storybook/preview.tsx
import { setupWorker } from "msw/browser";
import { mswLoader } from "msw-storybook-addon/csf3";
import { Suspense } from "react";
import type { Preview } from "storybook-react-rsbuild";

async function startMswWorker() {
    const worker = setupWorker();

    await worker.start({ onUnhandledFrame: "bypass" });

    return worker;
}

const preview: Preview = {
    decorators: [
        Story => (
            <Suspense fallback="UNHANDLED SUSPENSE BOUNDARY, should be handled in your components...">
                <Story />
            </Suspense>
        )
    ],
    loaders: [mswLoader(startMswWorker)]
};

export default preview;
```

> `mswLoader` is a factory in `msw-storybook-addon` v3 — it must be called. Passing the function itself (`loaders: [mswLoader]`, the v2 shape) type-checks but silently disables mocking. The setup function is optional; pass one only to customize the `worker.start` options.

```ts
// .storybook/main.ts — serve the MSW service worker from /public
const storybookConfig: StorybookConfig = {
    framework: getAbsolutePath("storybook-react-rsbuild"),
    staticDirs: ["public"]
};
```

If `public/mockServiceWorker.js` is missing, generate it from the Storybook application root with `pnpm dlx msw init`.

### Setup Decorator

The runtime and the `meta` object live in the **story file**, not in `.storybook/preview.tsx`.

```tsx
// Page.stories.tsx
import { withFireflyDecorator, initializeFireflyForStorybook } from "@squide/firefly-storybook";

const runtime = await initializeFireflyForStorybook({
    localModules: [registerModule]
});

const meta = {
    title: "Page",
    component: Page,
    decorators: [
        withFireflyDecorator(runtime)
    ],
    parameters: {
        msw: {
            handlers: [...runtime.requestHandlers]
        }
    }
};
```

### With Feature Flags

```tsx
import { initializeFireflyForStorybook, withFireflyDecorator, withFeatureFlagsOverrideDecorator } from "@squide/firefly-storybook";

const runtime = await initializeFireflyForStorybook({
    featureFlags: {
        "feature-key": true
    }
});

const meta = {
    decorators: [
        withFireflyDecorator(runtime)
    ]
};

// Override per-story
export const WithFeatureDisabled = {
    decorators: [
        withFeatureFlagsOverrideDecorator({ "feature-key": false })
    ]
};
```

### With Environment Variables

```tsx
import { initializeFireflyForStorybook } from "@squide/firefly-storybook";

const runtime = await initializeFireflyForStorybook({
    environmentVariables: {
        apiBaseUrl: "https://mock-api.example.com"
    }
});
```

### Without MSW Support

```tsx
import { initializeFireflyForStorybook } from "@squide/firefly-storybook";

const runtime = await initializeFireflyForStorybook({
    useMsw: false
});
```

### With Additional Plugins

Use `additionalPlugins` to register extra plugins (e.g., i18next) without a full `FireflyRuntime`:

```tsx
import { initializeFireflyForStorybook } from "@squide/firefly-storybook";
import { i18nextPlugin } from "@squide/i18next";

const runtime = await initializeFireflyForStorybook({
    additionalPlugins: [x => new i18nextPlugin(x, ["en-US", "fr-CA"], "en-US", "language")]
});
```

## Logging with @workleap/logging

### Setup

In **development mode**, a `BrowserConsoleLogger` is added automatically when no `loggers` option is provided — no setup is needed to see the bootstrapping logs. Providing `loggers` replaces that default, so include a `BrowserConsoleLogger` explicitly to keep console logging alongside your own loggers.

```ts
import { BrowserConsoleLogger } from "@workleap/logging";

const runtime = initializeFirefly({
    loggers: [new BrowserConsoleLogger()]
});
```

In **production mode**, no logger is added automatically. To log to the console in production, pass a `BrowserConsoleLogger` explicitly:

```ts
const runtime = initializeFirefly({
    mode: "production",
    loggers: [new BrowserConsoleLogger()]
});
```

### Multiple Loggers

```ts
import { BrowserConsoleLogger, LogLevel } from "@workleap/logging";
import { LogRocketLogger } from "@workleap/telemetry/react"; // or from "@workleap/logrocket/react"

const runtime = initializeFirefly({
    loggers: [
        new BrowserConsoleLogger(),
        new LogRocketLogger({ logLevel: LogLevel.information })
    ]
});
```

### Use in Components

```tsx
import { useLogger } from "@squide/firefly";

function Component() {
    const logger = useLogger();

    const handleClick = () => {
        logger.information("Button clicked");
    };

    return <button onClick={handleClick}>Click</button>;
}
```

### Log Levels

```ts
logger.debug("Debug message");      // Verbose debugging
logger.information("Info message"); // General information
logger.warning("Warning message");  // Potential issues
logger.error("Error message");      // Errors
logger.critical("Critical message"); // Criticals

// With structured data
logger
    .withText("Operation failed")
    .withError(error)
    .withObject({ userId, action })
    .error();
```

**Warning:** Never log Personally Identifiable Information (PII). API responses often contain sensitive data that will appear in session replays — remove every log outputting an API response before deploying to production. For debugging, use `console.log` instead: its output is not captured in LogRocket session replays.
