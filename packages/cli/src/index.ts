#!/usr/bin/env node

import {
  autocompleteMultiselect,
  cancel,
  intro,
  isCancel,
  log,
  note,
  outro,
  select,
  spinner,
} from "@clack/prompts"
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
} from "./config.js"
import { runShadcnAdd } from "./runner.js"

const VERSION = "0.1.2"

interface ParsedArgs {
  command: string
  positionals: string[]
  flags: Record<string, string | boolean>
}

interface CatalogComponent {
  name: string
  title?: string
  description?: string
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
  polycn add [components...] [--style <style>] [--overwrite] [--yes] [--dry-run]
  polycn switch [style] [--yes] [--dry-run]
  polycn list [--registry <url>]

Styles:
${STYLES.map((s) => `  - ${s.padEnd(10)} ${STYLE_DESCRIPTIONS[s]}`).join("\n")}

Examples:
  pnpm dlx polycn init
  pnpm dlx polycn add
  pnpm dlx polycn add button card input-group
  pnpm dlx polycn switch
  pnpm dlx polycn switch crystal
  pnpm dlx polycn list

Website: https://polycn.vercel.app
Docs:    https://polycn.vercel.app/docs
GitHub:  https://github.com/nickfrostech/polycn
`)
}

async function promptForStyle(
  message: string,
  initialValue: StyleId = "default",
  currentStyle?: StyleId
): Promise<StyleId | null> {
  if (!process.stdin.isTTY) {
    return initialValue
  }

  const chosen = await select<StyleId>({
    message,
    initialValue,
    options: STYLES.map((s) => ({
      value: s,
      label: s.charAt(0).toUpperCase() + s.slice(1),
      hint:
        currentStyle === s
          ? `${STYLE_DESCRIPTIONS[s]} (current)`
          : STYLE_DESCRIPTIONS[s],
    })),
  })

  if (isCancel(chosen)) {
    cancel("Operation cancelled.")
    return null
  }

  return chosen
}

async function fetchCatalog(registry: string): Promise<CatalogComponent[] | null> {
  try {
    const res = await fetch(`${normalizeRegistryUrl(registry)}/index.json`)
    if (!res.ok) return null
    const data = (await res.json()) as { components?: CatalogComponent[] }
    if (!Array.isArray(data.components)) return null
    return data.components
  } catch {
    return null
  }
}

async function handleInit(
  cwd: string,
  flags: Record<string, string | boolean>
): Promise<number> {
  const existing = readConfig(cwd)
  let style: StyleId = existing?.style ?? "default"

  if (!flags.yes && process.stdin.isTTY) {
    intro(`PolyCN CLI v${VERSION}`)
  }

  if (typeof flags.style === "string" && flags.style.length > 0) {
    if (!isValidStyle(flags.style)) {
      log.error(
        `Invalid style "${flags.style}". Available styles: ${STYLES.join(", ")}`
      )
      return 1
    }
    style = flags.style
  } else if (!flags.yes) {
    const picked = await promptForStyle(
      "Choose your PolyCN design style",
      style,
      existing?.style
    )
    if (!picked) return 0
    style = picked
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
    log.info(
      `[dry-run] Would write ${CONFIG_FILENAME}: style=${style}, registry=${registry}, uiDir=${uiDir}`
    )
    return 0
  }

  const writtenPath = writeConfig(cwd, { style, registry, uiDir })
  const updatedComponentsJson = registerPolycnInComponentsJson(cwd, registry)

  note(
    [
      `Config:   ${writtenPath}`,
      `Style:    ${style}`,
      `Registry: ${registry}`,
      `UI Dir:   ${uiDir}`,
      ...(updatedComponentsJson
        ? ["Namespace: registered @polycn in components.json"]
        : []),
    ].join("\n"),
    "Initialized PolyCN"
  )
  outro("Next: run `polycn add` to pick components interactively.")
  return 0
}

async function handleAdd(
  cwd: string,
  initialComponents: string[],
  flags: Record<string, string | boolean>
): Promise<number> {
  const config = readConfig(cwd)
  const requestedStyle =
    (typeof flags.style === "string" && flags.style) || config?.style || "default"

  if (!isValidStyle(requestedStyle)) {
    log.error(
      `Invalid style "${requestedStyle}". Available styles: ${STYLES.join(", ")}`
    )
    return 1
  }

  const registry = normalizeRegistryUrl(
    (typeof flags.registry === "string" && flags.registry) ||
      config?.registry ||
      DEFAULT_REGISTRY
  )
  const uiDir =
    (typeof flags.uiDir === "string" && flags.uiDir) ||
    config?.uiDir ||
    detectUiDir(cwd)

  let components = initialComponents

  if (components.length === 0) {
    if (!process.stdin.isTTY) {
      log.error(
        "Please specify at least one component to add. Example: polycn add button card"
      )
      return 1
    }

    intro(`PolyCN Add (${requestedStyle})`)
    const s = spinner()
    s.start(`Loading components from ${registry}`)
    const catalog = await fetchCatalog(registry)
    s.stop(
      catalog
        ? `Loaded ${catalog.length} components`
        : "Could not load remote catalog"
    )

    if (!catalog || catalog.length === 0) {
      log.error(
        `Could not fetch ${registry}/index.json. Pass component names directly, e.g. polycn add button card`
      )
      return 1
    }

    const installedSet = new Set(findInstalledComponents(cwd, uiDir))
    const sorted = [...catalog].sort((a, b) => a.name.localeCompare(b.name))

    const picked = await autocompleteMultiselect<string>({
      message: `Select components to install (style: ${requestedStyle})`,
      placeholder: "Type to filter, Space to select, Enter to install",
      required: true,
      maxItems: 12,
      options: sorted.map((c) => ({
        value: c.name,
        label: c.title ? `${c.name} (${c.title})` : c.name,
        hint: installedSet.has(c.name) ? "installed" : undefined,
      })),
    })

    if (isCancel(picked)) {
      cancel("Operation cancelled.")
      return 0
    }

    components = picked
  }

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

async function handleSwitch(
  cwd: string,
  positionals: string[],
  flags: Record<string, string | boolean>
): Promise<number> {
  const config = readConfig(cwd)
  const currentStyle = config?.style
  let targetStyle: StyleId

  if (positionals[0]) {
    if (!isValidStyle(positionals[0])) {
      log.error(
        `Invalid style "${positionals[0]}". Available styles: ${STYLES.join(", ")}`
      )
      return 1
    }
    targetStyle = positionals[0]
  } else {
    if (!process.stdin.isTTY) {
      log.error(
        `Please provide a target style: ${STYLES.join(", ")}\nExample: polycn switch crystal`
      )
      return 1
    }
    intro(`PolyCN Style Switch`)
    const suggested =
      STYLES.find((s) => s !== currentStyle) ?? "default"
    const picked = await promptForStyle(
      "Choose the target design style to hot-swap into",
      suggested,
      currentStyle
    )
    if (!picked) return 0
    targetStyle = picked
  }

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
    log.info(`No installed .tsx components found in "${uiDir}".`)
    if (!flags.dryRun) {
      writeConfig(cwd, { style: targetStyle, registry, uiDir })
      outro(`Updated ${CONFIG_FILENAME} default style to "${targetStyle}".`)
    }
    return 0
  }

  const s = spinner()
  s.start(`Checking installed components against ${registry}`)
  const catalog = await fetchCatalog(registry)
  s.stop("Catalog synced")

  const catalogNames = catalog ? new Set(catalog.map((c) => c.name)) : null
  const matching = catalogNames
    ? installed.filter((name) => catalogNames.has(name))
    : installed

  if (matching.length === 0) {
    log.info(`No PolyCN components matched in "${uiDir}".`)
    return 0
  }

  log.step(
    `Switching ${matching.length} component(s) in "${uiDir}" to "${targetStyle}": ${matching.join(", ")}`
  )

  const exitCode = runShadcnAdd({
    cwd,
    style: targetStyle,
    registry,
    components: matching,
    yes: true,
    overwrite: true,
    dryRun: Boolean(flags.dryRun),
  })

  if (exitCode === 0 && !flags.dryRun) {
    writeConfig(cwd, { style: targetStyle, registry, uiDir })
    outro(`Switched active style in ${CONFIG_FILENAME} to "${targetStyle}".`)
  }

  return exitCode
}

async function handleList(
  cwd: string,
  flags: Record<string, string | boolean>
): Promise<number> {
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

  const catalog = await fetchCatalog(registry)
  if (catalog) {
    const list = catalog.map((c) => c.name).sort()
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
    return
  }

  if (flags.help || !command) {
    printHelp()
    return
  }

  let code = 0
  switch (command) {
    case "init":
      code = await handleInit(cwd, flags)
      break
    case "add":
      code = await handleAdd(cwd, positionals, flags)
      break
    case "switch":
      code = await handleSwitch(cwd, positionals, flags)
      break
    case "list":
      code = await handleList(cwd, flags)
      break
    default:
      log.error(`Unknown command "${command}". Run "polycn --help" for usage.`)
      code = 1
  }

  process.exitCode = code
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err))
  process.exitCode = 1
})
