#!/usr/bin/env node
/**
 * PolyCN Community Style Scaffolder (Interactive + Flag Mode)
 *
 * Interactive usage:
 *   pnpm style:new
 *
 * Non-interactive usage:
 *   pnpm style:new <slug> [--label="Display Name"] [--category=editorial] [--author="@github"] [--description="..."]
 */
import fs from "node:fs"
import path from "node:path"
import readline from "node:readline/promises"
import { stdin as input, stdout as output } from "node:process"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, "..")
const designsRoot = path.join(repoRoot, "registry", "designs")

const CATEGORIES = [
  "minimal",
  "glass",
  "brutalist",
  "gaming",
  "retro",
  "editorial",
  "organic",
  "neon",
  "custom",
]

function parseArgs(argv) {
  const args = argv.slice(2)
  const slug = args.find((a) => !a.startsWith("--"))
  const flags = {}
  for (const a of args) {
    if (a.startsWith("--")) {
      const [key, ...rest] = a.slice(2).split("=")
      flags[key] = rest.join("=") || "true"
    }
  }
  return { slug, flags }
}

function toCamelCase(slug) {
  return slug.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase())
}

function toTitleCase(slug) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

function validateSlug(raw) {
  const slug = (raw || "").trim().toLowerCase()
  if (!slug || !/^[a-z][a-z0-9-]{1,23}$/.test(slug)) {
    return {
      ok: false,
      error:
        "Use 2-24 lowercase letters, digits, or hyphens, starting with a letter (e.g. paper-ink).",
    }
  }
  if (fs.existsSync(path.join(designsRoot, slug))) {
    return {
      ok: false,
      error: `Style "${slug}" already exists in registry/designs/${slug}. Please choose another name.`,
    }
  }
  return { ok: true, slug }
}

function parseCategory(raw) {
  const trimmed = (raw || "").trim().toLowerCase()
  if (!trimmed) return { ok: true, category: "custom" }
  const idx = Number.parseInt(trimmed, 10)
  if (!Number.isNaN(idx) && idx >= 1 && idx <= CATEGORIES.length) {
    return { ok: true, category: CATEGORIES[idx - 1] }
  }
  if (CATEGORIES.includes(trimmed)) {
    return { ok: true, category: trimmed }
  }
  return {
    ok: false,
    error: `Choose 1-${CATEGORIES.length} or one of: ${CATEGORIES.join(", ")}`,
  }
}

async function promptInteractive(initialSlug, flags) {
  const rl = readline.createInterface({ input, output })
  console.log("\n=== PolyCN Style Scaffolder ===\n")

  try {
    // 1. Style slug
    let slug = ""
    let slugCandidate = initialSlug
    while (!slug) {
      const answer =
        slugCandidate !== undefined
          ? slugCandidate
          : await rl.question("1. Style slug (e.g. paper-ink): ")
      slugCandidate = undefined
      const check = validateSlug(answer)
      if (check.ok) {
        slug = check.slug
      } else {
        console.log(`   -> ${check.error}`)
      }
    }

    // 2. Display label
    const defaultLabel = toTitleCase(slug)
    const labelAnswer =
      flags.label ||
      (await rl.question(`2. Display name [${defaultLabel}]: `)).trim()
    const label = labelAnswer || defaultLabel

    // 3. Category selection
    let category = ""
    if (flags.category) {
      const check = parseCategory(flags.category)
      if (check.ok) category = check.category
      else console.log(`   -> ${check.error}`)
    }
    if (!category) {
      console.log("\n3. Select a category:")
      CATEGORIES.forEach((cat, i) => {
        console.log(`   ${i + 1}. ${cat}`)
      })
      while (!category) {
        const answer = await rl.question(
          `   Enter number or name [9 = custom]: `
        )
        const check = parseCategory(answer)
        if (check.ok) {
          category = check.category
        } else {
          console.log(`   -> ${check.error}`)
        }
      }
    }

    // 4. Author handle
    const authorAnswer =
      flags.author ||
      (await rl.question("4. GitHub handle (e.g. @your-handle): ")).trim()
    const author = authorAnswer || "@community"
    const authorUrl =
      flags["author-url"] ||
      (author.startsWith("@")
        ? `https://github.com/${author.slice(1)}`
        : "https://github.com")

    // 5. Short description
    const defaultDesc = `Custom ${label} design system for PolyCN.`
    const descAnswer =
      flags.description ||
      (await rl.question(`5. Short description [${defaultDesc}]: `)).trim()
    const description = descAnswer || defaultDesc

    return { slug, label, category, author, authorUrl, description }
  } finally {
    rl.close()
  }
}

async function main() {
  const { slug: argSlug, flags } = parseArgs(process.argv)

  let config
  if (argSlug && flags.label && flags.category && flags.author) {
    // Non-interactive mode
    const slugCheck = validateSlug(argSlug)
    if (!slugCheck.ok) {
      console.error(slugCheck.error)
      process.exit(1)
    }
    const catCheck = parseCategory(flags.category)
    if (!catCheck.ok) {
      console.error(catCheck.error)
      process.exit(1)
    }
    config = {
      slug: slugCheck.slug,
      label: flags.label,
      category: catCheck.category,
      author: flags.author,
      authorUrl:
        flags["author-url"] ||
        (flags.author.startsWith("@")
          ? `https://github.com/${flags.author.slice(1)}`
          : "https://github.com"),
      description:
        flags.description || `Custom ${flags.label} design system for PolyCN.`,
    }
  } else {
    config = await promptInteractive(argSlug, flags)
  }

  const { slug, label, category, author, authorUrl, description } = config
  const sourceDir = path.join(designsRoot, "default")
  const targetDir = path.join(designsRoot, slug)
  fs.mkdirSync(targetDir, { recursive: true })

  const camel = toCamelCase(slug)
  const files = fs.readdirSync(sourceDir).filter((f) => f.endsWith(".ts"))
  let copiedRecipes = 0

  for (const file of files) {
    if (file === "tokens.ts") continue
    const srcPath = path.join(sourceDir, file)
    const destPath = path.join(targetDir, file)
    const content = fs
      .readFileSync(srcPath, "utf8")
      .replace(
        /export const default([A-Z]\w*Recipe)/g,
        `export const ${camel}$1`
      )
      .replace(/style:\s*"default"/g, `style: "${slug}"`)
    fs.writeFileSync(destPath, content, "utf8")
    copiedRecipes += 1
  }

  const tokensContent = `import type { DesignTokens } from "../../types"

export const ${camel}Tokens: DesignTokens = {
  style: "${slug}",
  label: ${JSON.stringify(label)},
  category: "${category}",
  tier: "community",
  author: ${JSON.stringify(author)},
  authorUrl: ${JSON.stringify(authorUrl)},
  description: ${JSON.stringify(description)},
}
`
  fs.writeFileSync(path.join(targetDir, "tokens.ts"), tokensContent, "utf8")

  console.log(`\n[PolyCN] Scaffolded community style "${slug}" (${label})!`)
  console.log(`  -> Created registry/designs/${slug}/tokens.ts`)
  console.log(`  -> Copied & renamed ${copiedRecipes} component recipes from default/`)
  console.log(`\nNext steps:`)
  console.log(`  1. Add "${slug}" to DESIGN_STYLES in registry/types.ts`)
  console.log(`  2. Register ${camel}Tokens and recipes in registry/index.ts`)
  console.log(`  3. Customize recipes in registry/designs/${slug}/*.ts (light + dark mode)`)
  console.log(`  4. Validate all 68 components: pnpm run validate:styles`)
  console.log(`  5. Compile static JSON + playground: pnpm run build:registry`)
  console.log(`  6. Open a Pull Request (see CONTRIBUTING.md).\n`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
