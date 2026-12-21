# Documentation builds

Install the pinned package manager and locked dependencies before building:

```sh
corepack enable
pnpm install --frozen-lockfile
```

`pnpm dev` previews the current source and Less styles. `pnpm run build:docs`
builds production examples with the published `rsuite-table-docs` package alias
from package.json, including its matching Less styles. Update that exact alias
and the lockfile after a new table version is published.

To check unreleased examples with an optimized source build:

```sh
RSUITE_TABLE_DOCS_SOURCE=true pnpm run build:docs
```

Pull requests build both production documentation and the source preview. Main
deployments build the published package; the source preview is not deployed.

## Documentation site

[table.rsuitejs.com](https://table.rsuitejs.com/) uses the static `assets/` directory
from `pnpm run build:docs`. Run `pnpm run check:docs` to type-check the site and validate the JSX examples. Netlify reads the build settings from `netlify.toml`.
Preserve the existing hash IDs in `docs/catalog.ts` when changing titles.

Examples are editable JSX modules. Write single-line imports and end with
`export default ComponentName;`. The editor provides the imported components from
`docs/index.tsx`. The example loader inserts local fixtures before the first statement
so the copied code can run in a React app. Keep the API tables in the root README
up to date. The reference page reads them during the build.
