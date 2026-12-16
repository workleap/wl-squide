// @ts-check

/** @type {import("syncpack").RcFile} */
export default {
    semverGroups: [
        {
            packages: ["@squide/*"],
            dependencyTypes: ["prod", "peer"],
            range: "^",
            label: "Packages should use ^ for dependencies and peerDependencies."
        },
        {
            packages: ["@squide/*", "@basic/*", "@endpoints/*", "@storybook/*"],
            dependencyTypes: ["dev"],
            range: "",
            label: "Samples should pin devDependencies."
        },
        {
            packages: ["@tooling/*"],
            dependencyTypes: ["prod", "dev"],
            range: "",
            label: "Tooling packages should pin dependencies and devDependencies."
        },
        {
            packages: ["@basic/host", "@endpoints/host", "@endpoints/express-server", "@storybook/app", "@storybook/host"],
            dependencyTypes: ["prod", "dev"],
            range: "",
            label: "Samples host applications should pin dependencies and devDependencies."
        },
        {
            packages: ["@basic/another-local-module", "@basic/local-module", "@basic/shared", "@basic/shell", "@endpoints/another-local-module", "@endpoints/i18next", "@endpoints/layouts", "@endpoints/local-module", "@endpoints/shared", "@endpoints/shell", "@storybook/app", "@storybook/host"],
            dependencyTypes: ["peer"],
            range: "^",
            label: "Samples library projects should use ^ for peerDependencies."
        },
        {
            packages: ["workspace-root"],
            dependencyTypes: ["dev"],
            range: "",
            label: "Workspace root should pin devDependencies."
        }
    ],
    versionGroups: [
        {
            // "@types/react", "react" and "react-dom" declares ranges to support React 18 and 19.
            // It's messing up with syncpack.
            packages: ["@squide/*"],
            dependencies: ["@types/react", "react", "react-dom"],
            dependencyTypes: ["peer"],
            isIgnored: true
        },
        {
            packages: ["@basic/*", "@endpoints/*", "@storybook/*"],
            dependencies: ["@squide/*"],
            dependencyTypes: ["prod"],
            isIgnored: true
        },
        {
            packages: ["**"],
            dependencyTypes: ["prod", "dev", "peer"],
            preferVersion: "highestSemver",
            label: "Packages and Samples should have a single version across the repository."
        }
    ]
};
