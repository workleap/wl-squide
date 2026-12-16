import { loadEnv } from "@rsbuild/core";
import { defineDevConfig } from "@tooling/rsbuild-config";
import path from "node:path";

const { parsed } = loadEnv({
    cwd: path.resolve("../../..")
});

export default defineDevConfig({
    environmentVariables: {
        ...parsed
    }
});
