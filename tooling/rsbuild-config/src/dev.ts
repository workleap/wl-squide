import { defineConfig, type RsbuildConfig, type RsbuildEntry } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginSvgr } from "@rsbuild/plugin-svgr";
import path from "node:path";
import { defineEnvironmentVariables, type EnvironmentVariables } from "./environmentVariables.ts";

export interface DefineDevConfigOptions {
    entry?: RsbuildEntry;
    // Set to false to hide the error overlay of the dev server.
    overlay?: boolean;
    // The variables to expose on "process.env".
    environmentVariables?: EnvironmentVariables;
}

export function defineDevConfig(options: DefineDevConfigOptions = {}): RsbuildConfig {
    const { entry = { index: path.resolve("./src/index.tsx") }, overlay, environmentVariables = {} } = options;

    return defineConfig({
        mode: "development",
        dev: {
            assetPrefix: "/",
            lazyCompilation: false,
            hmr: true,
            client: overlay === false ? { overlay: false } : undefined
        },
        server: {
            host: "localhost",
            port: 8080,
            historyApiFallback: true
        },
        source: {
            entry,
            define: defineEnvironmentVariables(environmentVariables)
        },
        output: {
            target: "web",
            minify: false,
            sourceMap: {
                js: "cheap-module-source-map",
                css: true
            }
        },
        html: {
            template: path.resolve("./public/index.html")
        },
        plugins: [pluginReact({ fastRefresh: true }), pluginSvgr({ svgrOptions: { exportType: "named" } })]
    });
}
