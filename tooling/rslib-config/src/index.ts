import { pluginReact } from "@rsbuild/plugin-react";
import { defineConfig, type RslibConfig } from "@rslib/core";
import path from "node:path";

export interface DefineBuildConfigOptions {
    // Whether the package has React code to transform.
    react?: boolean;
}

// The package is compiled file by file (bundleless) from its tsconfig.build.json file.
export function defineBuildConfig(options: DefineBuildConfigOptions = {}): RslibConfig {
    const { react = false } = options;

    return defineConfig({
        mode: "production",
        lib: [
            {
                format: "esm",
                syntax: "esnext",
                bundle: false,
                dts: true
            }
        ],
        source: {
            entry: {
                index: "./src/**"
            },
            tsconfigPath: path.resolve("./tsconfig.build.json")
        },
        output: {
            target: "web",
            distPath: {
                root: "./dist"
            },
            cleanDistPath: true,
            minify: false,
            sourceMap: {
                js: "source-map",
                css: true
            }
        },
        plugins: react ? [pluginReact()] : []
    });
}
