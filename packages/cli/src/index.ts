#!/usr/bin/env node

import * as readline from "readline/promises"
import {
  CONFIG_FILENAME,
  DEFAULT_REGISTRY,
  STYLE_DESCRIPTIONS,
  STYLES,
  detectUiDir,
  findInstalledComponents,
  isValidStyle,
  normalizeRegistryUrl,
  readConfig,
  registerPolycnInComponentsJson,
  writeConfig,
  type StyleId,
} from "./config"
import { runShadcnAdd } from "./runner"

const VERSION = "0.1.0"

interface ParsedArgs {
  command: string
  positionals: string[]
  flags: Record<string, string | boolean>
}

function parseArgs(argv: string[]): ParsedArgs {
  const positionals: string[] = []
  const flags: Record<string, string | boolean> = {}

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === "-h" || arg === "--help") {
      flags.help = true
    } else if (arg === "-v" || arg === "--version") {
      flags.version = true
    } else if (arg === "-y" || arg === "--yes") {
      flags.yes = true
    } else if (arg === "-o" || arg === "--overwrite") {
      flags.overwrite = true
    } else if (arg === "--dry-run") {
      flags.dryRun = true
    } else if (arg === "-s" || arg === "--style") {
      flags.style = argv[++i] || ""
    } else if (arg.startsWith("--style=")) {
      flags.style = arg.slice("--style=".length)
    } else if (arg === "-r" || arg === "--registry") {
      flags.registry = argv[++i] || ""
    } else if (arg.startsWith("--registry=")) {
      flags.registry = arg.slice("--registry=".length)
    } else if (arg === "--ui-dir") {
      flags.uiDir = argv[++i] || ""
    } else if (arg.startsWith("--ui-dir=")) {
      flags.uiDir = arg.slice("--ui-dir=".length)
    } else if (!arg.startsWith("-")) {
      positionals.push(arg)
    }
  }

  const [command = "", ...rest] = positionals
  return { command, positionals: rest, flags }
}

function printHelp(): void {
  console.log(`
PolyCN CLI v${VERSION} — Polymorphic UI Component Ecosystem

Usage:
  polycn init [--style <style>] [--registry <url>] [--ui-dir <path>]
  polycn add <components...> [--style <style>] [--overwrite] [--yes] [--dry-run]
  polycn switch <style> [--yes] [--dry-run]
  polycn list [--registry <url>]

Styles:
${STYLES.map((s) => `  - ${s.padEnd(10)} ${STYLE_DESCRIPTIONS[s]}`).join("\n")}

Examples:
  pnpm dlx polycn init --style brutal
  pnpm dlx polycn add button card input-group
  pnpm dlx polycn switch crystal
  pnpm dlx polycn list
`)
}

async function promptForStyle(defaultStyle: StyleId = "default"): Promise<StyleId> {
  if (!process.stdin.isTTY) {
    return defaultStyle
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  try {
    console.log("\nChoose your PolyCN design style:")
    STYLES.forEach((s, idx) => {
      console.log(`  ${idx + 1}. ${s.padEnd(10)} ${STYLE_DESCRIPTIONS[s]}`)
    })
    const answer = (
      await rl.question(`\nSelect style (1-${STYLES.length} or name) [${defaultStyle}]: `)
    )
      .trim()
      .toLowerCase()

    if (!answer) return defaultStyle
    const num = Number(answer)
    if (Number.isInteger(num) && num >= 1 && num <= STYLES.length) {
      return STYLES[num - 1]
    }
    if (isValidStyle(answer)) {
      return answer
    }
    console.log(`Unknown style "${answer}", using "${defaultStyle}".`)
    return defaultStyle
  } finally {
    rl.close()
  }
}

async function handleInit(cwd: string, flags: Record<string, string | boolean>): Promise<number> {
  const existing = readConfig(cwd)
  let style: StyleId = existing?.style ?? "default"

  if (typeof flags.style === "string" && flags.style.length > 0) {
    if (!isValidStyle(flags.style)) {
      console.error(
        `Invalid style "${flags.style}". Available styles: ${STYLES.join(", ")}`
      )
      return 1
    }
    style = flags.style
  } else if (!flags.yes) {
    style = await promptForStyle(style)
  }

  const registry = normalizeRegistryUrl(
    (typeof flags.registry === "string" && flags.registry) ||
      existing?.registry ||
      DEFAULT_REGISTRY
  )
  const uiDir =
    (typeof flags.uiDir === "string" && flags.uiDir) ||
    existing?.uiDir ||
    detectUiDir(cwd)

  if (flags.dryRun) {
    console.log(`[dry-run] Would write ${CONFIG_FILENAME}:`, {
      style,
      registry,
      uiDir,
    })
    return 0
  }

  const writtenPath = writeConfig(cwd, { style, registry, uiDir })
  const updatedComponentsJson = registerPolycnInComponentsJson(cwd, registry)

  console.log(`\nInitialized PolyCN in ${writtenPath}`)
  console.log(`  style:    ${style}`)
  console.log(`  registry: ${registry}`)
  console.log(`  uiDir:    ${uiDir}`)
  if (updatedComponentsJson) {
    console.log(`  Updated components.json with @polycn registry namespace.`)
  }
  console.log(`\nNext: polycn add button card input`)
  return 0
}

function handleAdd(
  cwd: string,
  components: string[],
  flags: Record<string, string | boolean>
): number {
  if (components.length === 0) {
    console.error("Please specify at least one component to add. Example: polycn add button card")
    return 1
  }

  const config = readConfig(cwd)
  const requestedStyle =
    (typeof flags.style === "string" && flags.style) || config?.style || "default"

  if (!isValidStyle(requestedStyle)) {
    console.error(
      `Invalid style "${requestedStyle}". Available styles: ${STYLES.join(", ")}`
    )
    return 1
  }

  const registry = normalizeRegistryUrl(
    (typeof flags.registry === "string" && flags.registry) ||
      config?.registry ||
      DEFAULT_REGISTRY
  )

  return runShadcnAdd({
    cwd,
    style: requestedStyle,
    registry,
    components,
    yes: Boolean(flags.yes),
    overwrite: Boolean(flags.overwrite),
    dryRun: Boolean(flags.dryRun),
  })
}

async function fetchCatalogComponents(registry: string): Promise<Set<string> | null> {
  try {
    const res = await fetch(`${normalizeRegistryUrl(registry)}/index.json`)
    if (!res.ok) return null
    const data = (await res.json()) as { components?: { name: string }[] }
    if (!Array.isArray(data.components)) return null
    return new Set(data.components.map((c) => c.name))
  } catch {
    return null
  }
}

async function handleSwitch(
  cwd: string,
  positionals: string[],
  flags: Record<string, string | boolean>
): Promise<number> {
  const targetStyle = positionals[0]
  if (!targetStyle || !isValidStyle(targetStyle)) {
    console.error(
      `Please provide a valid target style: ${STYLES.join(", ")}\nExample: polycn switch crystal`
    )
    return 1
  }

  const config = readConfig(cwd)
  const registry = normalizeRegistryUrl(
    (typeof flags.registry === "string" && flags.registry) ||
      config?.registry ||
      DEFAULT_REGISTRY
  )
  const uiDir =
    (typeof flags.uiDir === "string" && flags.uiDir) ||
    config?.uiDir ||
    detectUiDir(cwd)

  const installed = findInstalledComponents(cwd, uiDir)
  if (installed.length === 0) {
    console.log(`No installed .tsx components found in "${uiDir}".`)
    if (!flags.dryRun) {
      writeConfig(cwd, { style: targetStyle, registry, uiDir })
      console.log(`Updated ${CONFIG_FILENAME} default style to "${targetStyle}".`)
    }
    return 0
  }

  const catalog = await fetchCatalogComponents(registry)
  const matching = catalog
    ? installed.filter((name) => catalog.has(name))
    : installed

  if (matching.length === 0) {
    console.log(`No PolyCN components matched in "${uiDir}".`)
    return 0
  }

  console.log(
    `Switching ${matching.length} component(s) in "${uiDir}" to "${targetStyle}": ${matching.join(", ")}`
  )

  const exitCode = runShadcnAdd({
    cwd,
    style: targetStyle,
    registry,
    components: matching,
    yes: Boolean(flags.yes),
    overwrite: true,
    dryRun: Boolean(flags.dryRun),
  })

  if (exitCode === 0 && !flags.dryRun) {
    writeConfig(cwd, { style: targetStyle, registry, uiDir })
    console.log(`\nSwitched active style in ${CONFIG_FILENAME} to "${targetStyle}".`)
  }

  return exitCode
}

async function handleList(cwd: string, flags: Record<string, string | boolean>): Promise<number> {
  const config = readConfig(cwd)
  const registry = normalizeRegistryUrl(
    (typeof flags.registry === "string" && flags.registry) ||
      config?.registry ||
      DEFAULT_REGISTRY
  )

  console.log(`\nPolyCN Styles (${STYLES.length}):`)
  for (const s of STYLES) {
    const marker = config?.style === s ? " (active)" : ""
    console.log(`  - ${s.padEnd(10)} ${STYLE_DESCRIPTIONS[s]}${marker}`)
  }

  const catalog = await fetchCatalogComponents(registry)
  if (catalog) {
    const list = [...catalog].sort()
    console.log(`\nComponents from ${registry} (${list.length}):`)
    console.log(`  ${list.join(", ")}`)
  } else {
    console.log(
      `\n(Could not fetch live catalog from ${registry}/index.json — pass --registry <url> to inspect a custom host.)`
    )
  }

  return 0
}

async function main(): Promise<void> {
  const { command, positionals, flags } = parseArgs(process.argv.slice(2))
  const cwd = process.cwd()

  if (flags.version) {
    console.log(VERSION)
    process.exit(0)
  }

  if (flags.help || !command) {
    printHelp()
    process.exit(0)
  }

  let code = 0
  switch (command) {
    case "init":
      code = await handleInit(cwd, flags)
      break
    case "add":
      code = handleAdd(cwd, positionals, flags)
      break
    case "switch":
      code = await handleSwitch(cwd, positionals, flags)
      break
    case "list":
      code = await handleList(cwd, flags)
      break
    default:
      console.error(`Unknown command "${command}". Run "polycn --help" for usage.`)
      code = 1
  }

  process.exit(code)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
