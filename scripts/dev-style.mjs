#!/usr/bin/env node
/**
 * PolyCN Single-Style Live Workbench (Dev Only)
 *
 * Compiles ONLY the selected style (<1s for 68 components), watches
 * registry/designs/<style>/ for changes, and launches the Playground at
 * /studio?style=<style>.
 *
 * Usage:
 *   pnpm dev:style <slug>
 *   pnpm dev:style          (interactive style picker)
 */
import fs from "node:fs"
import path from "node:path"
import readline from "node:readline/promises"
import { spawn, spawnSync } from "node:child_process"
import { stdin as input, stdout as output } from "node:process"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, "..")
const designsRoot = path.join(repoRoot, "registry", "designs")
const generatorDir = path.join(repoRoot, "packages", "generator")
const playgroundDir = path.join(repoRoot, "playground")
const tscBin = path.join(
  playgroundDir,
  "node_modules",
  "typescript",
  "bin",
  "tsc"
)
const viteBin = path.join(playgroundDir, "node_modules", "vite", "bin", "vite.js")
const buildScript = path.join(
  generatorDir,
  "dist",
  "packages",
  "generator",
  "src",
  "build.js"
)

function getAvailableStyles() {
  return fs
    .readdirSync(designsRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
}

async function pickStyle(initial) {
  const styles = getAvailableStyles()
  if (initial && styles.includes(initial)) return initial

  const rl = readline.createInterface({ input, output })
  try {
    if (initial) {
      console.log(`Style "${initial}" not found in registry/designs/.`)
    }
    console.log("\nSelect a style to preview in /studio:")
    styles.forEach((s, i) => console.log(`  ${i + 1}. ${s}`))

    while (true) {
      const answer = (await rl.question("\nEnter number or style name: ")).trim()
      const idx = Number.parseInt(answer, 10)
      if (!Number.isNaN(idx) && idx >= 1 && idx <= styles.length) {
        return styles[idx - 1]
      }
      if (styles.includes(answer)) return answer
      console.log(`  -> Please choose 1-${styles.length} or one of: ${styles.join(", ")}`)
    }
  } finally {
    rl.close()
  }
}

function compileSingleStyle(style) {
  const compileRes = spawnSync(
    process.execPath,
    [tscBin, "-p", path.join(generatorDir, "tsconfig.json")],
    { cwd: generatorDir, stdio: "inherit" }
  )
  if (compileRes.status !== 0) return false

  const buildRes = spawnSync(
    process.execPath,
    [buildScript, `--style=${style}`],
    { cwd: generatorDir, stdio: "inherit" }
  )
  return buildRes.status === 0
}

async function main() {
  const argStyle = process.argv.slice(2).find((a) => !a.startsWith("--"))
  const style = await pickStyle(argStyle)

  console.log(`\n[PolyCN Studio] Compiling style "${style}" only...`)
  if (!compileSingleStyle(style)) {
    console.error("[PolyCN Studio] Initial compile failed. Fix errors above and retry.")
    process.exit(1)
  }

  const watchDir = path.join(designsRoot, style)
  let timer = null
  let rebuilding = false

  console.log(`[PolyCN Studio] Watching registry/designs/${style}/ for changes...`)
  const watcher = fs.watch(watchDir, { recursive: true }, (_event, filename) => {
    if (!filename || !filename.endsWith(".ts")) return
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      if (rebuilding) return
      rebuilding = true
      console.log(`\n[PolyCN Studio] ${filename} changed — recompiling "${style}"...`)
      compileSingleStyle(style)
      rebuilding = false
    }, 200)
  })

  console.log(
    `[PolyCN Studio] Launching Playground at http://localhost:5173/studio?style=${style}\n`
  )
  const viteProc = spawn(
    process.execPath,
    [viteBin, "--open", `/studio?style=${style}`],
    { cwd: playgroundDir, stdio: "inherit" }
  )

  const cleanup = () => {
    watcher.close()
    viteProc.kill()
    process.exit(0)
  }

  process.on("SIGINT", cleanup)
  process.on("SIGTERM", cleanup)
  viteProc.on("exit", (code) => {
    watcher.close()
    process.exit(code ?? 0)
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
