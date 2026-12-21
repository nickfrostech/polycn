import { spawnSync } from "child_process"
import {
  detectPackageManager,
  normalizeRegistryUrl,
  type PackageManager,
  type StyleId,
} from "./config.js"

export interface ShadcnAddOptions {
  cwd: string
  style: StyleId
  registry: string
  components: string[]
  yes?: boolean
  overwrite?: boolean
  dryRun?: boolean
}

export function buildComponentUrls(
  registry: string,
  style: StyleId,
  components: string[]
): string[] {
  const base = normalizeRegistryUrl(registry)
  return components.map((comp) => {
    const clean = comp.trim().toLowerCase().replace(/\.json$/, "")
    return `${base}/${style}/${clean}.json`
  })
}

export function buildShadcnCommand(
  pm: PackageManager,
  urls: string[],
  options: { yes?: boolean; overwrite?: boolean }
): { cmd: string; args: string[] } {
  const shadcnArgs = ["shadcn@latest", "add", ...urls]
  if (options.yes) shadcnArgs.push("--yes")
  if (options.overwrite) shadcnArgs.push("--overwrite")

  switch (pm) {
    case "pnpm":
      return { cmd: "pnpm", args: ["dlx", ...shadcnArgs] }
    case "bun":
      return { cmd: "bunx", args: shadcnArgs }
    case "yarn":
      return { cmd: "yarn", args: ["dlx", ...shadcnArgs] }
    case "npm":
    default:
      return { cmd: "npx", args: shadcnArgs }
  }
}

export function runShadcnAdd(options: ShadcnAddOptions): number {
  const pm = detectPackageManager(options.cwd)
  const urls = buildComponentUrls(
    options.registry,
    options.style,
    options.components
  )
  const { cmd, args } = buildShadcnCommand(pm, urls, {
    yes: options.yes,
    overwrite: options.overwrite,
  })

  if (options.dryRun) {
    console.log(`[dry-run] ${cmd} ${args.join(" ")}`)
    return 0
  }

  console.log(`\nInstalling ${options.components.length} PolyCN (${options.style}) component(s)...`)
  console.log(`> ${cmd} ${args.join(" ")}\n`)

  const result = spawnSync(cmd, args, {
    cwd: options.cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  })

  if (result.error) {
    console.error(`Failed to execute ${cmd}:`, result.error.message)
    return 1
  }

  return result.status ?? 0
}
