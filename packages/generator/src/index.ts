import {
  COMPONENTS,
  DESIGN_STYLES,
  DESIGN_TOKENS,
  RECIPES,
  type ComponentRecipe,
  type ComponentSchema,
  type DesignStyle,
  type DesignTokens,
  type ShadcnRegistryItem,
} from "../../../registry/index"
import { validateRecipe } from "./validator"

export { validateRecipe, isSlotRecipe, isVariantRecipe } from "./validator"

function mergeCssVars(
  a?: DesignTokens["cssVars"],
  b?: DesignTokens["cssVars"]
): DesignTokens["cssVars"] | undefined {
  if (!a && !b) return undefined
  const merged: NonNullable<DesignTokens["cssVars"]> = {}
  if (a?.theme || b?.theme) merged.theme = { ...a?.theme, ...b?.theme }
  if (a?.light || b?.light) merged.light = { ...a?.light, ...b?.light }
  if (a?.dark || b?.dark) merged.dark = { ...a?.dark, ...b?.dark }
  return Object.keys(merged).length > 0 ? merged : undefined
}

function mergeCssRules(
  a?: DesignTokens["css"],
  b?: DesignTokens["css"]
): DesignTokens["css"] | undefined {
  if (!a && !b) return undefined
  return { ...a, ...b }
}

const DEFAULT_REGISTRY_BASE_URL =
  process.env.POLYCN_REGISTRY_URL?.trim().replace(/\/+$/, "") ||
  "https://polycn.vercel.app/r"

export interface CompiledEntry {
  style: DesignStyle
  component: string
  tsxContent: string
  registryItem: ShadcnRegistryItem
  warnings: string[]
}

export function compileRegistryItem(
  schema: ComponentSchema,
  render: (recipe: ComponentRecipe) => string,
  recipe: ComponentRecipe,
  tokens: DesignTokens
): { entry?: CompiledEntry; warnings: string[]; errors: string[] } {
  const { recipe: validatedRecipe, warnings, errors } = validateRecipe(
    schema,
    recipe
  )

  if (errors.length > 0) {
    return { warnings, errors }
  }

  const tsxContent = render(validatedRecipe)

  // Merge & deduplicate dependencies across schema + style tokens + component recipe
  const dependencies = Array.from(
    new Set([
      ...schema.dependencies,
      ...(tokens.dependencies ?? []),
      ...(validatedRecipe.dependencies ?? []),
    ])
  )

  const cssVars = mergeCssVars(tokens.cssVars, validatedRecipe.cssVars)
  const css = mergeCssRules(tokens.css, validatedRecipe.css)

  const registryItem: ShadcnRegistryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: schema.name,
    type: "registry:ui",
    title: schema.title,
    description: `${schema.description} Styled with PolyCN ${tokens.label}.`,
    dependencies,
    ...(schema.devDependencies?.length
      ? { devDependencies: schema.devDependencies }
      : {}),
    ...(schema.registryDependencies?.length
      ? {
          registryDependencies: schema.registryDependencies.map((dep) =>
            dep.startsWith("http://") ||
            dep.startsWith("https://") ||
            dep.startsWith("@")
              ? dep
              : `${DEFAULT_REGISTRY_BASE_URL}/${validatedRecipe.style}/${dep}.json`
          ),
        }
      : {}),
    files: [
      {
        path: schema.targetPath,
        content: tsxContent,
        type: "registry:ui",
      },
    ],
    ...(cssVars ? { cssVars } : {}),
    ...(css ? { css } : {}),
  }

  return {
    entry: {
      style: validatedRecipe.style,
      component: schema.name,
      tsxContent,
      registryItem,
      warnings,
    },
    warnings,
    errors: [],
  }
}

export interface BuildResult {
  entries: CompiledEntry[]
  warnings: string[]
  errors: string[]
}

export function compileAll(options?: { style?: DesignStyle }): BuildResult {
  const entries: CompiledEntry[] = []
  const allWarnings: string[] = []
  const allErrors: string[] = []

  const targetStyles: readonly DesignStyle[] = options?.style
    ? [options.style]
    : DESIGN_STYLES

  for (const style of targetStyles) {
    const tokens = DESIGN_TOKENS[style]
    const styleRecipes = RECIPES[style]

    if (!tokens) {
      allErrors.push(`Unknown style "${style}". Available: ${DESIGN_STYLES.join(", ")}`)
      continue
    }

    for (const [componentName, registered] of Object.entries(COMPONENTS)) {
      const recipe = styleRecipes?.[componentName]
      if (!recipe) {
        allErrors.push(
          `[${style}/${componentName}] No recipe registered in registry/designs/${style}/${componentName}.ts.`
        )
        continue
      }

      const { entry, warnings, errors } = compileRegistryItem(
        registered.schema,
        registered.render,
        recipe,
        tokens
      )

      allWarnings.push(...warnings)
      allErrors.push(...errors)
      if (entry) {
        entries.push(entry)
      }
    }
  }

  return { entries, warnings: allWarnings, errors: allErrors }
}
