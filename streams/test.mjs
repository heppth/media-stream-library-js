#!/usr/bin/env node
// Compiles the TypeScript tests with esbuild and runs them with uvu.
import { spawnSync } from 'node:child_process'
import { readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

import { buildSync } from 'esbuild'

const outdir = 'dist-test'
rmSync(outdir, { recursive: true, force: true })

buildSync({
  entryPoints: readdirSync('tests')
    .filter((f) => f.endsWith('.test.ts'))
    .map((f) => join('tests', f)),
  outdir,
  outExtension: { '.js': '.mjs' },
  platform: 'node',
  format: 'esm',
  target: 'node20',
  bundle: true,
  packages: 'external',
  tsconfig: 'tsconfig.json',
  sourcemap: 'inline',
  logLevel: 'warning',
})

const { status } = spawnSync(
  process.execPath,
  [join('..', 'node_modules', 'uvu', 'bin.js'), outdir, '\\.test\\.mjs$'],
  { stdio: 'inherit' }
)
rmSync(outdir, { recursive: true, force: true })
process.exit(status ?? 1)
