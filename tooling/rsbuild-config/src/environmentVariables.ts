export type EnvironmentVariables = Record<string, unknown>;

// The values are stringified because Rsbuild replaces the text as-is. Otherwise, "production" would become production
// after the replacement and fail on an undefined variable.
// For more information, view: https://rsbuild.rs/guide/advanced/env-vars#using-define.
export function defineEnvironmentVariables(environmentVariables: EnvironmentVariables) {
    const values: Record<string, string> = {};

    for (const key of Object.keys(environmentVariables)) {
        values[key] = JSON.stringify(environmentVariables[key]);
    }

    return {
        // An object is always provided, to ensure "process.env" is always available.
        "process.env": values
    };
}
