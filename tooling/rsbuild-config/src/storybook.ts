import { defineConfig, type RsbuildConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginSvgr } from "@rsbuild/plugin-svgr";
import { defineEnvironmentVariables } from "./environmentVariables.ts";

export function defineStorybookConfig(): RsbuildConfig {
    return defineConfig({
        dev: {
            // Lazy compilation conflicts with the top-level await of the story files and fails with "RuntimeError: factory is undefined".
            lazyCompilation: false
        },
        source: {
            define: defineEnvironmentVariables({})
        },
        output: {
            target: "web",
            minify: false,
            sourceMap: {
                js: "cheap-module-source-map",
                css: true
            }
        },
        plugins: [pluginReact(), pluginSvgr({ svgrOptions: { exportType: "named" } })],
        tools: {
            rspack: {
                optimization: {
                    // Modules concatenation is disabled until https://github.com/rstackjs/storybook-rsbuild/issues/403 is fixed.
                    concatenateModules: false
                }
            }
        }
    });
}
