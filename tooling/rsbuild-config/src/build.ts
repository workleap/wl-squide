import { defineConfig, type RsbuildConfig, type RsbuildEntry } from "@rsbuild/core";
import { pluginImageCompress } from "@rsbuild/plugin-image-compress";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginSvgr } from "@rsbuild/plugin-svgr";
import path from "node:path";
import { defineEnvironmentVariables, type EnvironmentVariables } from "./environmentVariables.ts";

export interface DefineBuildConfigOptions {
    entry?: RsbuildEntry;
    // The variables to expose on "process.env".
    environmentVariables?: EnvironmentVariables;
}

export function defineBuildConfig(options: DefineBuildConfigOptions = {}): RsbuildConfig {
    const { entry = { index: path.resolve("./src/index.tsx") }, environmentVariables = {} } = options;

    return defineConfig({
        mode: "production",
        source: {
            entry,
            define: defineEnvironmentVariables(environmentVariables)
        },
        output: {
            target: "web",
            distPath: {
                root: path.resolve("./dist")
            },
            cleanDistPath: true,
            assetPrefix: "/",
            minify: true,
            sourceMap: {
                js: "source-map",
                css: true
            },
            // The polyfills come from the "core-js" dependency of this package.
            polyfill: "usage"
        },
        splitChunks: {
            preset: "per-package",
            chunks: "all"
        },
        html: {
            template: path.resolve("./public/index.html")
        },
        plugins: [pluginReact({ fastRefresh: false }), pluginSvgr({ svgrOptions: { exportType: "named" } }), pluginImageCompress(["jpeg", "png", "ico", "svg"])]
    });
}
