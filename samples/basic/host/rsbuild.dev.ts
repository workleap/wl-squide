import { defineDevConfig } from "@tooling/rsbuild-config";

export default defineDevConfig({
    overlay: false,
    environmentVariables: {
        NETLIFY: process.env.NETLIFY === "true"
    }
});
