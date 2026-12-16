import { loadEnv } from "@rsbuild/core";
import { defineDevConfig } from "@tooling/rsbuild-config";
import path from "node:path";

const { parsed } = loadEnv({
    cwd: path.resolve("../../..")
});

export default defineDevConfig({
    overlay: false,
    environmentVariables: {
        NETLIFY: process.env.NETLIFY === "true",
        USE_MSW: process.env.USE_MSW === "true",
        ...parsed
    }
});
