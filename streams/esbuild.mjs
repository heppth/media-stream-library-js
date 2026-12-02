#!/usr/bin/env node
import { existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

import { buildSync } from 'esbuild'

const buildDir = 'dist'

if (!existsSync(buildDir)) {
  mkdirSync(buildDir)
}

// Needed because readable-stream (used by stream-browserify) still references
// `global`, and the bundled code expects a `process` object.
const common = {
  platform: 'browser',
  entryPoints: ['src/index.browser.ts'],
  bundle: true,
  sourcemap: true,
  // avoid a list of browser targets by setting a common baseline ES level
  target: 'es2015',
}

const withPolyfills = {
  alias: { stream: 'stream-browserify' },
  define: { global: 'window', process: 'process_browser' },
  inject: ['polyfill.mjs'],
}

const bundles = [
  { format: 'esm', outfile: 'browser-esm.js', ...withPolyfills },
  { format: 'cjs', outfile: 'browser-cjs.js', ...withPolyfills },
  {
    format: 'esm',
    outfile: 'browser-light-esm.js',
    external: ['buffer', 'process', 'stream'],
  },
  {
    format: 'cjs',
    outfile: 'browser-light-cjs.js',
    external: ['buffer', 'process', 'stream'],
  },
  {
    format: 'iife',
    outfile: 'media-stream-library.min.js',
    globalName: 'mediaStreamLibrary',
    minify: true,
    ...withPolyfills,
  },
]

for (const { outfile, ...options } of bundles) {
  buildSync({ ...common, ...options, outfile: join(buildDir, outfile) })
}
