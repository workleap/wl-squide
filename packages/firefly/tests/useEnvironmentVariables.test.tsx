import { EnvironmentVariablesPlugin, FireflyProvider, FireflyRuntime, useEnvironmentVariables } from "@squide/firefly";
import { renderHook } from "@testing-library/react";
import { NoopLogger } from "@workleap/logging";
import type { ReactNode } from "react";
import { test } from "vitest";

declare module "@squide/firefly" {
    interface EnvironmentVariables {
        foo: string;
        bar: string;
    }
}

function renderUseEnvironmentVariablesHook(runtime: FireflyRuntime) {
    return renderHook(() => useEnvironmentVariables(), {
        wrapper: ({ children }: { children?: ReactNode }) => <FireflyProvider runtime={runtime}>{children}</FireflyProvider>
    });
}

test.concurrent("returns the registered environment variables", ({ expect }) => {
    const runtime = new FireflyRuntime({
        plugins: [x => new EnvironmentVariablesPlugin(x)],
        loggers: [new NoopLogger()]
    });

    runtime.registerEnvironmentVariable("foo", "1");

    const { result } = renderUseEnvironmentVariablesHook(runtime);

    expect(result.current).toEqual({ foo: "1" });
});

test.concurrent("when no environment variable is registered between two renders, returns the same object", ({ expect }) => {
    const runtime = new FireflyRuntime({
        plugins: [x => new EnvironmentVariablesPlugin(x)],
        loggers: [new NoopLogger()]
    });

    runtime.registerEnvironmentVariable("foo", "1");

    const { result, rerender } = renderUseEnvironmentVariablesHook(runtime);

    const variables1 = result.current;

    rerender();

    expect(result.current).toBe(variables1);
});

test.concurrent("when an environment variable is registered after the first render, the next render returns the updated environment variables", ({ expect }) => {
    const runtime = new FireflyRuntime({
        plugins: [x => new EnvironmentVariablesPlugin(x)],
        loggers: [new NoopLogger()]
    });

    runtime.registerEnvironmentVariable("foo", "1");

    const { result, rerender } = renderUseEnvironmentVariablesHook(runtime);

    runtime.registerEnvironmentVariable("bar", "2");

    rerender();

    expect(result.current).toEqual({ foo: "1", bar: "2" });
});
