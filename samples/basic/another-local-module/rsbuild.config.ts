import { defineDevConfig } from "@tooling/rsbuild-config";
import path from "node:path";

export default defineDevConfig({
    entry: {
        index: path.resolve("./src/dev/index.tsx")
    },
    overlay: false,
    environmentVariables: {
        NETLIFY: process.env.NETLIFY === "true"
    }
});
