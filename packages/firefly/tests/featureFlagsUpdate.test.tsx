// Covers the whole path of a feature flags update, from the LaunchDarkly client to the rendered navigation items,
// with the real AppRouter reducer. The other test files cover each link of that path with a mocked neighbour.

import { LocalModuleRegistry } from "@squide/core/internal";
import { FireflyProvider, FireflyRuntime, ModuleManager, toLocalModuleDefinitions, useDeferredRegistrations, useNavigationItems, type ModuleRegisterFunction } from "@squide/firefly";
import { AppRouterDispatcherContext, AppRouterStateContext, useAppRouterReducer } from "@squide/firefly/internal";
import { InMemoryLaunchDarklyClient, LaunchDarklyPlugin } from "@squide/launch-darkly";
import { act, render, screen, waitFor } from "@testing-library/react";
import { NoopLogger } from "@workleap/logging";
import { StrictMode } from "react";
import { describe, test, vi } from "vitest";

// The flag key is not declared with a module augmentation because it would apply to every test file of the package.
const ShowFeatureFlag = "show-feature" as never;

function Navigation() {
    const navigationItems = useNavigationItems();

    return (
        <ul>
            {navigationItems.map(x => (
                <li key={x.$id}>{x.$id}</li>
            ))}
        </ul>
    );
}

function Bootstrapper({ data }: { data: unknown }) {
    useDeferredRegistrations(data);

    return null;
}

function App({ data }: { data: unknown }) {
    const [state, dispatch] = useAppRouterReducer(false, false);

    return (
        <AppRouterDispatcherContext.Provider value={dispatch}>
            <AppRouterStateContext.Provider value={state}>
                <Bootstrapper data={data} />
                <Navigation />
            </AppRouterStateContext.Provider>
        </AppRouterDispatcherContext.Provider>
    );
}

describe.each([false, true])("strict mode: %s", strictMode => {
    test("when a feature flag changes, the deferred registrations are updated once and the navigation items are rendered again", async ({ expect }) => {
        const launchDarklyClient = new InMemoryLaunchDarklyClient({ [ShowFeatureFlag]: true });

        const runtime = new FireflyRuntime({
            moduleManager: x => new ModuleManager(x, [new LocalModuleRegistry()]),
            plugins: [x => new LaunchDarklyPlugin(x, launchDarklyClient)],
            loggers: [new NoopLogger()]
        });

        const deferredRegistration = vi.fn();

        const register: ModuleRegisterFunction<FireflyRuntime> = x => {
            x.registerNavigationItem({
                $id: "home",
                $label: "Home",
                to: "/"
            });

            return (deferredRuntime, _, operation) => {
                deferredRegistration(operation);

                if (deferredRuntime.getFeatureFlag(ShowFeatureFlag)) {
                    deferredRuntime.registerNavigationItem({
                        $id: "feature",
                        $label: "Feature",
                        to: "/feature"
                    });
                }
            };
        };

        await runtime.moduleManager.registerModules([...toLocalModuleDefinitions([register])]);

        const app = (
            <FireflyProvider runtime={runtime}>
                <App data={{ foo: "bar" }} />
            </FireflyProvider>
        );

        render(strictMode ? <StrictMode>{app}</StrictMode> : app);

        await waitFor(() => expect(screen.queryByText("feature")).not.toBeNull());

        expect(deferredRegistration).toHaveBeenCalledOnce();
        expect(deferredRegistration).toHaveBeenLastCalledWith("register");

        await act(async () => {
            launchDarklyClient.setFeatureFlags({ [ShowFeatureFlag]: false });
        });

        await waitFor(() => expect(screen.queryByText("feature")).toBeNull());

        expect(screen.queryByText("home")).not.toBeNull();
        expect(deferredRegistration).toHaveBeenCalledTimes(2);
        expect(deferredRegistration).toHaveBeenLastCalledWith("update");

        await act(async () => {
            launchDarklyClient.setFeatureFlags({ [ShowFeatureFlag]: true });
        });

        await waitFor(() => expect(screen.queryByText("feature")).not.toBeNull());

        expect(deferredRegistration).toHaveBeenCalledTimes(3);
    });
});
