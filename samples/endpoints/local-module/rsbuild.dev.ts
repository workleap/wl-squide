import { defineDevConfig } from "@tooling/rsbuild-config";
import path from "node:path";

export default defineDevConfig({
    overlay: false,
    entry: {
        index: path.resolve("./src/dev/index.tsx")
    },
    environmentVariables: {
        ISOLATED: process.env.ISOLATED === "true",
        USE_MSW: process.env.USE_MSW === "true"
    }
});
