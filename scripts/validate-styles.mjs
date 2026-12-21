#!/usr/bin/env node
/**
 * PolyCN Style Completeness & Recipe Validator
 *
 * Verifies every registered style implements all 68 components and all required slots/variants.
 */
import path from "node:path"
import { fileURLToPath } from "node:url"
import { createRequire } from "node:module"

const require = createRequire(import.meta.url)
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, "..")

const generatorEntry = path.join(
  repoRoot,
  "packages",
  "generator",
  "dist",
  "packages",
  "generator",
  "src",
  "index.js"
)
const registryEntry = path.join(
  repoRoot,
  "packages",
  "generator",
  "dist",
  "registry",
  "index.js"
)

const { compileAll } = require(generatorEntry)
const { COMPONENTS, DESIGN_STYLES, DESIGN_TOKENS } = require(registryEntry)

const totalComponents = Object.keys(COMPONENTS).length
const { entries, warnings, errors } = compileAll()

console.log(
  `\n[PolyCN Style Validator] Checking ${DESIGN_STYLES.length} styles x ${totalComponents} components...\n`
)

const counts = new Map()
for (const entry of entries) {
  counts.set(entry.style, (counts.get(entry.style) ?? 0) + 1)
}

for (const style of DESIGN_STYLES) {
  const count = counts.get(style) ?? 0
  const meta = DESIGN_TOKENS[style]
  const tier = meta?.tier ?? "community"
  const author = meta?.author ?? "Unknown"
  const status = count === totalComponents ? "PASS" : "FAIL"
  console.log(
    `  [${status}] ${style.padEnd(12)} ${String(count).padStart(2)}/${totalComponents} components  (${tier}, by ${author})`
  )
}

if (warnings.length > 0) {
  console.warn(`\nWarnings (${warnings.length}):`)
  for (const w of warnings) console.warn(`  WARN: ${w}`)
}

if (errors.length > 0) {
  console.error(`\nValidation Errors (${errors.length}):`)
  for (const e of errors) console.error(`  ERROR: ${e}`)
  process.exit(1)
}

console.log(
  `\nAll ${DESIGN_STYLES.length} styles passed (${entries.length} valid registry items).\n`
)
