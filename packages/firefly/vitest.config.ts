import { transform } from "@swc/core";
import react from "@vitejs/plugin-react";
import { defineConfig, type ViteUserConfig } from "vitest/config";

type VitePlugin = Exclude<NonNullable<ViteUserConfig["plugins"]>[number], false | null | undefined | PromiseLike<unknown> | unknown[]>;

// Compiles the source of every workspace package with React Compiler, like an application that compiles Squide does.
// Using SWC because that's the compiler implementation of Rsbuild applications.
function swcReactCompiler(): VitePlugin {
    return {
        name: "squide:swc-react-compiler",
        enforce: "pre",
        async transform(code, id) {
            const filename = id.split("?")[0].replaceAll("\\", "/");

            if (!/\/packages\/[^/]+\/src\/.+\.tsx?$/.test(filename)) {
                return null;
            }

            const result = await transform(code, {
                filename,
                swcrc: false,
                configFile: false,
                sourceMaps: true,
                jsc: {
                    target: "esnext",
                    parser: {
                        syntax: "typescript",
                        tsx: filename.endsWith(".tsx")
                    },
                    transform: {
                        react: {
                            runtime: "automatic"
                        },
                        reactCompiler: true
                    }
                }
            });

            return {
                code: result.code,
                map: result.map
            };
        }
    };
}

export default defineConfig({
    test: {
        environment: "happy-dom",
        include: ["tests/**/*.test.{ts,tsx}"],
        exclude: ["node_modules", "dist"],
        setupFiles: ["./vitest-setup.ts"],
        // Vitest 5 clears all mocks between tests by default, which races with "test.concurrent".
        clearMocks: false,
        reporters: "verbose",
        projects: [
            {
                extends: true,
                test: {
                    name: "default"
                }
            },
            {
                // The same tests, on a source compiled with React Compiler. Squide is published uncompiled, but
                // an application can compile it, and the compiler assumes the code follows the Rules of React.
                extends: true,
                plugins: [swcReactCompiler()],
                test: {
                    name: "react-compiler"
                }
            }
        ]
    },
    cacheDir: "./node_modules/.cache/vitest",
    plugins: [react()]
});
