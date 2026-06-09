# root dir
yarn install

# only streams
cd streams
yarn tsc --project tsconfig.json
node esbuild.mjs
npm pack
