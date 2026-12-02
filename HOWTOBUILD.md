# Build

Requires Node.js >= 20. Yarn is bundled in `.yarn/releases`.

```sh
# root dir
yarn install

cd streams
yarn build   # tsc (type declarations) + esbuild bundles into dist/
yarn test    # unit tests (uvu)
npm pack     # creates media-stream-library-<version>.tgz (runs a clean build first)
```

The file to deploy on the CDN is `streams/dist/media-stream-library.min.js`.

## Using the package

Reference the tarball from the consuming project, e.g.

```json
"media-stream-library": "file:../path/to/media-stream-library-13.3.3-slim1.tgz"
```

The package has no runtime dependencies. Its entry points are browser
bundles; types are in `dist/src/index.browser.d.ts`.
