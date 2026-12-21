import * as fs from "fs"
import * as path from "path"

export const STYLES = [
  "default",
  "frosted",
  "crystal",
  "brutal",
  "vanguard",
] as const

export type StyleId = (typeof STYLES)[number]

export const STYLE_DESCRIPTIONS: Record<StyleId, string> = {
  default: "Refined shadcn/ui Base UI baseline",
  frosted: "Pure matte frosted background blur",
  crystal: "Clear specular glassmorphism",
  brutal: "Thick borders & hard offset shadows",
  vanguard: "Tactical HUD chamfers & laser glow",
}

export const DEFAULT_REGISTRY = "https://polycn.vercel.app/r"
export const CONFIG_FILENAME = "polycn.json"

export interface PolycnConfig {
  $schema?: string
  style: StyleId
  registry: string
  uiDir: string
}

export function isValidStyle(value: string): value is StyleId {
  return (STYLES as readonly string[]).includes(value)
}

export function normalizeRegistryUrl(url: string): string {
  return url.replace(/\/+$/, "")
}

export function detectUiDir(cwd: string): string {
  const candidates = [
    "src/components/ui",
    "components/ui",
    "app/components/ui",
  ]

  // Check components.json aliases if present
  const componentsJsonPath = path.join(cwd, "components.json")
  if (fs.existsSync(componentsJsonPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(componentsJsonPath, "utf8"))
      const uiAlias: string | undefined = parsed?.aliases?.ui
      if (uiAlias) {
        const cleaned = uiAlias.replace(/^@\//, "")
        const withSrc = path.join(cwd, "src", cleaned)
        if (fs.existsSync(withSrc)) return path.join("src", cleaned).replace(/\\/g, "/")
        return cleaned.replace(/\\/g, "/")
      }
    } catch {
      // Ignore malformed components.json
    }
  }

  for (const rel of candidates) {
    if (fs.existsSync(path.join(cwd, rel))) {
      return rel
    }
  }

  return fs.existsSync(path.join(cwd, "src"))
    ? "src/components/ui"
    : "components/ui"
}

export function readConfig(cwd: string): PolycnConfig | null {
  const configPath = path.join(cwd, CONFIG_FILENAME)
  if (!fs.existsSync(configPath)) return null

  try {
    const raw = JSON.parse(fs.readFileSync(configPath, "utf8"))
    const style = isValidStyle(raw.style) ? raw.style : "default"
    return {
      style,
      registry: normalizeRegistryUrl(raw.registry || DEFAULT_REGISTRY),
      uiDir: raw.uiDir || detectUiDir(cwd),
    }
  } catch {
    return null
  }
}

export function writeConfig(cwd: string, config: PolycnConfig): string {
  const configPath = path.join(cwd, CONFIG_FILENAME)
  const payload: PolycnConfig = {
    style: config.style,
    registry: normalizeRegistryUrl(config.registry),
    uiDir: config.uiDir,
  }
  fs.writeFileSync(configPath, JSON.stringify(payload, null, 2) + "\n", "utf8")
  return configPath
}

export function registerPolycnInComponentsJson(
  cwd: string,
  registryUrl: string
): boolean {
  const componentsJsonPath = path.join(cwd, "components.json")
  if (!fs.existsSync(componentsJsonPath)) return false

  try {
    const parsed = JSON.parse(fs.readFileSync(componentsJsonPath, "utf8"))
    parsed.registries = parsed.registries || {}
    parsed.registries["@polycn"] = `${normalizeRegistryUrl(registryUrl)}/{name}.json`
    fs.writeFileSync(
      componentsJsonPath,
      JSON.stringify(parsed, null, 2) + "\n",
      "utf8"
    )
    return true
  } catch {
    return false
  }
}

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun"

export function detectPackageManager(cwd: string): PackageManager {
  if (fs.existsSync(path.join(cwd, "pnpm-lock.yaml"))) return "pnpm"
  if (fs.existsSync(path.join(cwd, "bun.lockb")) || fs.existsSync(path.join(cwd, "bun.lock"))) {
    return "bun"
  }
  if (fs.existsSync(path.join(cwd, "yarn.lock"))) return "yarn"
  if (fs.existsSync(path.join(cwd, "package-lock.json"))) return "npm"

  const ua = process.env.npm_config_user_agent || ""
  if (ua.startsWith("pnpm")) return "pnpm"
  if (ua.startsWith("bun")) return "bun"
  if (ua.startsWith("yarn")) return "yarn"
  return "pnpm"
}

export function findInstalledComponents(cwd: string, uiDir: string): string[] {
  const fullDir = path.join(cwd, uiDir)
  if (!fs.existsSync(fullDir)) return []

  return fs
    .readdirSync(fullDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".tsx"))
    .map((entry) => entry.name.replace(/\.tsx$/, ""))
    .sort()
}
