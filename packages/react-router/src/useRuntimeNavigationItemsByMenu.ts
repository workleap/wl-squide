import { useRuntime } from "@squide/core";
import type { ReactRouterRuntime } from "./ReactRouterRuntime.ts";

export function useRuntimeNavigationItemsByMenu() {
    // The navigation items change while the runtime instance stays the same: React Compiler must not cache them.
    "use no memo";

    const runtime = useRuntime() as ReactRouterRuntime;

    return runtime.getNavigationItemsByMenu();
}
