import { defineBuildConfig } from "@tooling/rsbuild-config";

export default defineBuildConfig({
    environmentVariables: {
        NETLIFY: process.env.NETLIFY === "true"
    }
});
