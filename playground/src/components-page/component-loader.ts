import {
  ALL_COMPONENTS,
  SECTIONS,
  type ComponentRow,
  type SectionId,
  type StyleId,
} from "../sections/types"

export interface ComponentEntry {
  id: string
  title: string
  sectionId: SectionId
  sectionLabel: string
}

const SECTION_LABELS = Object.fromEntries(
  SECTIONS.map((s) => [s.id, s.label])
) as Record<SectionId, string>

export const SORTED_COMPONENTS: ComponentEntry[] = [...ALL_COMPONENTS]
  .map((c) => ({
    id: c.id,
    title: c.title,
    sectionId: c.sectionId,
    sectionLabel: SECTION_LABELS[c.sectionId],
  }))
  .sort((a, b) => a.title.localeCompare(b.title))

const sectionLoaders: Record<
  SectionId,
  () => Promise<{ ROWS: ComponentRow[] }>
> = {
  essentials: () => import("../sections/essentials"),
  "forms-disclosure": () => import("../sections/forms-disclosure"),
  overlays: () => import("../sections/overlays"),
  "form-ergonomics": () => import("../sections/form-ergonomics"),
  "layout-data": () => import("../sections/layout-data"),
  "complex-widgets": () => import("../sections/complex-widgets"),
  charts: () => import("../sections/charts"),
  "ai-agentic": () => import("../sections/ai-agentic"),
}

const sectionCache = new Map<SectionId, ComponentRow[]>()

export async function loadComponentRow(
  sectionId: SectionId,
  componentId: string
): Promise<ComponentRow | null> {
  let rows = sectionCache.get(sectionId)
  if (!rows) {
    const mod = await sectionLoaders[sectionId]()
    rows = mod.ROWS
    sectionCache.set(sectionId, rows)
  }
  return rows.find((r) => r.id === componentId) ?? null
}

const rawModules = import.meta.glob("../generated/*/*.tsx", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>

const sourceCache = new Map<string, string>()

export async function loadComponentSource(
  style: StyleId,
  componentId: string
): Promise<string> {
  const key = `../generated/${style}/${componentId}.tsx`
  const cached = sourceCache.get(key)
  if (cached !== undefined) return cached

  const loader = rawModules[key]
  if (!loader) {
    return `// Source file not found for ${style}/${componentId}.tsx`
  }
  const code = await loader()
  sourceCache.set(key, code)
  return code
}

export function buildUsageSnippet(
  id: string,
  title: string,
  rawSource: string
): string {
  // Extract exported PascalCase component symbols from the generated source
  const exportBlockMatch = rawSource.match(/export\s*\{([\s\S]*?)\}/)
  const symbols: string[] = []

  if (exportBlockMatch) {
    for (const part of exportBlockMatch[1].split(",")) {
      const cleaned = part
        .replace(/type\s+/g, "")
        .trim()
        .split(/\s+as\s+/)
        .pop()
        ?.trim()
      if (cleaned && /^[A-Z]/.test(cleaned)) {
        symbols.push(cleaned)
      }
    }
  }

  if (symbols.length === 0) {
    const fallback = title.replace(/[^A-Za-z0-9]/g, "")
    return `import { ${fallback} } from "@/components/ui/${id}"

export function Example() {
  return <${fallback} />
}`
  }

  const shown = symbols.slice(0, 4)
  const root = shown[0]
  const importLine =
    shown.length <= 2
      ? `import { ${shown.join(", ")} } from "@/components/ui/${id}"`
      : `import {\n  ${shown.join(",\n  ")},\n} from "@/components/ui/${id}"`

  if (shown.length === 1) {
    return `${importLine}

export function ${root}Example() {
  return <${root}>${title}</${root}>
}`
  }

  const children = shown
    .slice(1)
    .map((s) => `      <${s} />`)
    .join("\n")

  return `${importLine}

export function ${root}Example() {
  return (
    <${root}>
${children}
    </${root}>
  )
}`
}
