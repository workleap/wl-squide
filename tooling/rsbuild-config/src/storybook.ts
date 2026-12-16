import { defineConfig, type RsbuildConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginSvgr } from "@rsbuild/plugin-svgr";
import { defineEnvironmentVariables } from "./environmentVariables.ts";

export function defineStorybookConfig(): RsbuildConfig {
    return defineConfig({
        dev: {
            lazyCompilation: true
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
