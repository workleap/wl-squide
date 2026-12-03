import { transform } from "@swc/core";

// Compiles the source of every workspace package with React Compiler, like an application that compiles Squide does.
// Using SWC because that's the compiler implementation of Rsbuild applications.
function swcReactCompiler() {
    return {
        name: "squide:swc-react-compiler",
        enforce: "pre" as const,
        async transform(code: string, id: string) {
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

// The Vitest projects of a package with React hooks or components: the same tests twice, on the source as is and on
// a source compiled with React Compiler. Squide is published uncompiled, but an application can compile it, and the
// compiler assumes the code follows the Rules of React.
export const reactCompilerProjects = [
    {
        extends: true as const,
        test: {
            name: "default"
        }
    },
    {
        extends: true as const,
        plugins: [swcReactCompiler()],
        test: {
            name: "react-compiler"
        }
    }
];
