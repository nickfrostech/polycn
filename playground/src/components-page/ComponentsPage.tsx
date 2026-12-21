import { useEffect, useMemo, useState } from "react"
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Search,
  Sparkles,
  Terminal,
} from "lucide-react"

import type { ColorTheme, RadiusSize } from "../home/StyleDock"
import { STYLES, type ComponentRow, type StyleId } from "../sections/types"
import {
  buildUsageSnippet,
  loadComponentRow,
  loadComponentSource,
  SORTED_COMPONENTS,
} from "./component-loader"
import { DocsShell, type TocItem } from "./DocsShell"

const PALETTES: { id: ColorTheme; label: string; swatch: string }[] = [
  { id: "zinc", label: "Zinc", swatch: "bg-neutral-800 dark:bg-neutral-200" },
  { id: "violet", label: "Violet", swatch: "bg-purple-600" },
  { id: "emerald", label: "Emerald", swatch: "bg-emerald-600" },
  { id: "amber", label: "Amber", swatch: "bg-amber-500" },
  { id: "rose", label: "Rose", swatch: "bg-rose-500" },
]

const RADII: { id: RadiusSize; label: string; title: string }[] = [
  { id: "sm", label: "S", title: "Small radius" },
  { id: "md", label: "M", title: "Medium radius" },
  { id: "lg", label: "L", title: "Large radius" },
]

const PREVIEW_STAGE_BG: Record<StyleId, string> = {
  default: "bg-card/40",
  frosted:
    "bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.14),transparent_52%),radial-gradient(circle_at_80%_80%,rgba(56,189,248,0.14),transparent_52%)] bg-neutral-100/70 dark:bg-neutral-950",
  crystal:
    "bg-[radial-gradient(circle_at_15%_15%,rgba(168,85,247,0.28),transparent_50%),radial-gradient(circle_at_85%_30%,rgba(14,165,233,0.26),transparent_50%),radial-gradient(circle_at_50%_90%,rgba(236,72,153,0.20),transparent_55%)] bg-indigo-100/60 dark:bg-slate-950",
  brutal: "bg-card/30",
  vanguard: "bg-neutral-100/60 dark:bg-neutral-950",
}

const DETAIL_TOC: TocItem[] = [
  { id: "preview", label: "Preview" },
  { id: "code", label: "Code" },
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
]

const INDEX_TOC: TocItem[] = [{ id: "all-components", label: "All Components" }]

function CopyButton({
  text,
  label = "Copy",
}: {
  text: string
  label?: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-md border border-border/80 bg-card/80 px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-emerald-500" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  )
}

function ComponentsDirectory({
  onNavigate,
}: {
  onNavigate: (path: string) => void
}) {
  const [query, setQuery] = useState("")

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SORTED_COMPONENTS
    return SORTED_COMPONENTS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.sectionLabel.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <div className="pt-8">
      <p className="text-xs text-muted-foreground">Docs / Components</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Components
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        All {SORTED_COMPONENTS.length} PolyCN components in alphabetical order.
        Every component ships across Default, Frosted, Crystal, Brutal, and
        Vanguard with identical Base UI APIs.
      </p>

      <div className="relative mt-6 max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${SORTED_COMPONENTS.length} components...`}
          aria-label="Search components directory"
          className="h-9 w-full rounded-lg border border-border/80 bg-muted/40 pr-3 pl-9 text-sm text-foreground outline-none transition-colors focus:border-primary"
        />
      </div>

      <section id="all-components" className="mt-8 scroll-mt-24">
        <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 md:grid-cols-3">
          {matches.map((comp) => (
            <button
              key={comp.id}
              type="button"
              onClick={() => onNavigate(`/components/${comp.id}`)}
              className="group flex items-center justify-between rounded-lg border border-transparent px-3 py-2.5 text-left transition-colors hover:border-border/70 hover:bg-muted/40"
            >
              <span className="text-sm font-medium text-foreground group-hover:text-primary">
                {comp.title}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">
                {comp.sectionLabel}
              </span>
            </button>
          ))}
        </div>

        {matches.length === 0 && (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No components matching &ldquo;{query}&rdquo;
          </p>
        )}
      </section>
    </div>
  )
}

export default function ComponentsPage({
  componentId,
  onNavigate,
  isDark,
  onToggleDark,
}: {
  componentId?: string
  onNavigate: (path: string) => void
  isDark: boolean
  onToggleDark: () => void
}) {
  const [style, setStyle] = useState<StyleId>("default")
  const [colorTheme, setColorTheme] = useState<ColorTheme>("zinc")
  const [radiusSize, setRadiusSize] = useState<RadiusSize>("md")
  const [installTab, setInstallTab] = useState<"polycn" | "shadcn" | "ai">(
    "polycn"
  )
  const [codeExpanded, setCodeExpanded] = useState(false)

  const currentIndex = useMemo(() => {
    if (!componentId) return -1
    return SORTED_COMPONENTS.findIndex((c) => c.id === componentId)
  }, [componentId])

  const activeComponent =
    currentIndex >= 0 ? SORTED_COMPONENTS[currentIndex] : null
  const prevComponent =
    currentIndex > 0 ? SORTED_COMPONENTS[currentIndex - 1] : null
  const nextComponent =
    currentIndex >= 0 && currentIndex < SORTED_COMPONENTS.length - 1
      ? SORTED_COMPONENTS[currentIndex + 1]
      : null

  const [loadedRow, setLoadedRow] = useState<{
    id: string
    row: ComponentRow | null
  } | null>(null)
  const [loadedSource, setLoadedSource] = useState<{
    key: string
    code: string
  } | null>(null)

  useEffect(() => {
    if (!activeComponent) return
    let active = true
    loadComponentRow(activeComponent.sectionId, activeComponent.id).then(
      (row) => {
        if (active) {
          setLoadedRow({ id: activeComponent.id, row })
        }
      }
    )
    return () => {
      active = false
    }
  }, [activeComponent])

  const sourceKey = activeComponent ? `${style}/${activeComponent.id}` : ""
  useEffect(() => {
    if (!activeComponent) return
    let active = true
    loadComponentSource(style, activeComponent.id).then((code) => {
      if (active) {
        setLoadedSource({ key: sourceKey, code })
      }
    })
    return () => {
      active = false
    }
  }, [style, activeComponent, sourceKey])

  useEffect(() => {
    document.documentElement.style.removeProperty("--poly-brutal-radius")
    document.documentElement.setAttribute("data-radius", radiusSize)
  }, [radiusSize])

  useEffect(() => {
    const root = document.documentElement
    if (colorTheme === "zinc") {
      root.removeAttribute("data-theme")
    } else {
      root.setAttribute("data-theme", colorTheme)
    }
  }, [colorTheme])

  const usageCode = useMemo(() => {
    if (!activeComponent) return ""
    const raw = loadedSource?.key === sourceKey ? loadedSource.code : ""
    return buildUsageSnippet(activeComponent.id, activeComponent.title, raw)
  }, [activeComponent, loadedSource, sourceKey])

  // /components (no :id) → Alphabetical Components Directory
  if (!activeComponent) {
    return (
      <DocsShell
        pathname="/components"
        tocItems={INDEX_TOC}
        onNavigate={onNavigate}
        isDark={isDark}
        onToggleDark={onToggleDark}
      >
        <ComponentsDirectory onNavigate={onNavigate} />
      </DocsShell>
    )
  }

  const row = loadedRow?.id === activeComponent.id ? loadedRow.row : null
  const isRowLoading = loadedRow?.id !== activeComponent.id
  const rawCode = loadedSource?.key === sourceKey ? loadedSource.code : ""
  const isSourceLoading = loadedSource?.key !== sourceKey

  const polycnCmd = `pnpm dlx polycn add ${activeComponent.id}`
  const shadcnCmd = `pnpm dlx shadcn@latest add https://polycn.vercel.app/r/${style}/${activeComponent.id}.json`
  const aiPrompt = `Install and use the PolyCN ${activeComponent.title} component in the "${style}" design style:

1. Run: pnpm dlx polycn add ${activeComponent.id} --style ${style}
2. Import from "@/components/ui/${activeComponent.id}"
3. Follow Base UI conventions (use the \`render\` prop instead of \`asChild\`) and keep styling consistent with the "${style}" tokens.`
  const activeInstallCmd =
    installTab === "polycn"
      ? polycnCmd
      : installTab === "shadcn"
        ? shadcnCmd
        : aiPrompt

  const selectComponent = (id: string) => {
    setCodeExpanded(false)
    onNavigate(`/components/${id}`)
  }

  return (
    <DocsShell
      pathname={`/components/${activeComponent.id}`}
      activeComponentId={activeComponent.id}
      tocItems={DETAIL_TOC}
      onNavigate={onNavigate}
      isDark={isDark}
      onToggleDark={onToggleDark}
    >
      {/* Persistent Centered Style / Color / Radius Changer (non-sticky on mobile) */}
      <div className="z-20 -mx-2 bg-background/90 px-2 pt-4 pb-1 backdrop-blur-md md:sticky md:top-14">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          {/* Underline Style Tabs */}
          <div className="flex flex-wrap items-center gap-4">
            {STYLES.map((s) => {
              const active = style === s.id
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStyle(s.id)}
                  className={`relative pb-2 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary" />
                  )}
                </button>
              )
            })}
          </div>

          <span className="hidden h-4 w-px bg-border sm:inline-block" />

          {/* Nameless Color Circles */}
          <div className="flex items-center gap-1.5 pb-1">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setColorTheme(p.id)}
                title={p.label}
                aria-label={`Use ${p.label} palette`}
                className={`flex size-6 items-center justify-center rounded-full border transition-transform hover:scale-110 ${
                  colorTheme === p.id
                    ? "scale-110 border-foreground"
                    : "border-transparent"
                }`}
              >
                <span className={`size-3.5 rounded-full ${p.swatch}`} />
              </button>
            ))}
          </div>

          <span className="hidden h-4 w-px bg-border sm:inline-block" />

          {/* Radius Switcher */}
          <div
            className="flex items-center gap-1 pb-1"
            role="group"
            aria-label="Border radius"
          >
            <span className="mr-1 text-xs text-muted-foreground">Radius</span>
            {RADII.map((r) => {
              const active = radiusSize === r.id
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRadiusSize(r.id)}
                  title={r.title}
                  aria-label={r.title}
                  className={`flex size-6 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                    active
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {r.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Zero-layout-shift left-to-right loading bar */}
        <div className="mt-1.5 h-0.5 w-full overflow-hidden rounded-full bg-border/40">
          {(isRowLoading || isSourceLoading) && (
            <div className="poly-loading-bar h-full w-1/3 rounded-full bg-primary" />
          )}
        </div>
      </div>

      {/* Component Title & Metadata */}
      <div className="mt-8 space-y-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <button
            type="button"
            onClick={() => onNavigate("/components")}
            className="hover:text-foreground"
          >
            Components
          </button>
          <span>/</span>
          <span>{activeComponent.sectionLabel}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {activeComponent.title}
          </h1>
          {row?.primitive && (
            <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              {row.primitive}
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          Polymorphic {activeComponent.title} component styled for{" "}
          <span className="font-medium text-foreground capitalize">
            {style}
          </span>
          . Switch styles, colors, or radius above to preview live.
        </p>
      </div>

      {/* 1. PREVIEW (The Look) */}
      <section id="preview" className="mt-8 scroll-mt-32">
        <h2 className="mb-3 text-base font-semibold tracking-tight text-foreground">
          Preview
        </h2>
        <div
          className={`flex min-h-65 w-full items-center justify-center overflow-x-auto rounded-xl border border-border/80 p-6 sm:p-10 transition-colors ${PREVIEW_STAGE_BG[style]}`}
        >
          {row ? (
            <div className="flex w-full max-w-xl items-center justify-center">
              {row.renderCell(style)}
            </div>
          ) : (
            <span className="text-xs text-muted-foreground">
              Loading {activeComponent.title}...
            </span>
          )}
        </div>
      </section>

      {/* 2. CODE (Live Style Source) */}
      <section id="code" className="mt-12 scroll-mt-32">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              Code
            </h2>
            <span className="rounded-md border border-border/70 bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              {style}/{activeComponent.id}.tsx
            </span>
          </div>
          <CopyButton text={rawCode} label="Copy code" />
        </div>

        <div className="relative overflow-hidden rounded-xl border border-border/80 bg-muted/30">
          <pre
            className={`overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground/90 ${
              codeExpanded ? "max-h-none" : "max-h-80"
            }`}
          >
            <code>{rawCode || "Loading source..."}</code>
          </pre>

          {!codeExpanded && rawCode.split("\n").length > 18 && (
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-center bg-linear-to-t from-background via-background/90 to-transparent pt-12 pb-3">
              <button
                type="button"
                onClick={() => setCodeExpanded(true)}
                className="rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-muted"
              >
                Expand code
              </button>
            </div>
          )}

          {codeExpanded && (
            <div className="flex justify-center border-t border-border/60 bg-background/80 py-2">
              <button
                type="button"
                onClick={() => setCodeExpanded(false)}
                className="text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Collapse code
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. INSTALLATION */}
      <section id="installation" className="mt-12 scroll-mt-32">
        <h2 className="mb-3 text-base font-semibold tracking-tight text-foreground">
          Installation
        </h2>

        <div className="overflow-hidden rounded-xl border border-border/80 bg-muted/30">
          <div className="flex items-center justify-between border-b border-border/70 px-3 py-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setInstallTab("polycn")}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  installTab === "polycn"
                    ? "bg-card text-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                polycn CLI
              </button>
              <button
                type="button"
                onClick={() => setInstallTab("shadcn")}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  installTab === "shadcn"
                    ? "bg-card text-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                shadcn CLI
              </button>
              <button
                type="button"
                onClick={() => setInstallTab("ai")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  installTab === "ai"
                    ? "bg-card text-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Sparkles className="size-3 text-primary" />
                <span>AI Prompt</span>
              </button>
            </div>
            <CopyButton
              text={activeInstallCmd}
              label={installTab === "ai" ? "Copy prompt" : "Copy"}
            />
          </div>

          {installTab === "ai" ? (
            <pre className="overflow-x-auto px-4 py-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground/90">
              <code>{aiPrompt}</code>
            </pre>
          ) : (
            <div className="flex items-center gap-2.5 overflow-x-auto px-4 py-3.5 font-mono text-xs text-foreground">
              <Terminal className="size-3.5 shrink-0 text-primary" />
              <code className="whitespace-nowrap">{activeInstallCmd}</code>
            </div>
          )}
        </div>

        <p className="mt-2.5 text-xs text-muted-foreground">
          Switch all installed components to{" "}
          <span className="font-mono text-foreground">{style}</span> at any time
          with{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
            pnpm dlx polycn switch {style}
          </code>
          .
        </p>
      </section>

      {/* 4. USAGE */}
      <section id="usage" className="mt-12 scroll-mt-32">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            Usage
          </h2>
          <CopyButton text={usageCode} label="Copy usage" />
        </div>

        <div className="overflow-hidden rounded-xl border border-border/80 bg-muted/30">
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground/90">
            <code>{usageCode}</code>
          </pre>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <div className="mt-14 flex items-center justify-between border-t border-border/70 pt-6">
        {prevComponent ? (
          <button
            type="button"
            onClick={() => selectComponent(prevComponent.id)}
            className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            <ChevronLeft className="size-3.5 text-muted-foreground" />
            <span>{prevComponent.title}</span>
          </button>
        ) : (
          <span />
        )}

        {nextComponent && (
          <button
            type="button"
            onClick={() => selectComponent(nextComponent.id)}
            className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            <span>{nextComponent.title}</span>
            <ChevronRight className="size-3.5 text-muted-foreground" />
          </button>
        )}
      </div>
    </DocsShell>
  )
}
