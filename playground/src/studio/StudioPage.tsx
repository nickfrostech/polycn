import { useEffect, useState } from "react"
import { Columns2, Moon, Sun } from "lucide-react"

import { PolycnLogo } from "../components/PolycnLogo"
import type { ColorTheme, RadiusSize } from "../home/StyleDock"
import {
  SECTIONS,
  STYLES,
  type ComponentRow,
  type SectionId,
  type StyleId,
} from "../sections/types"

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

function getInitialStyle(): StyleId {
  const param = new URLSearchParams(window.location.search).get("style")
  const match = STYLES.find((s) => s.id === param)
  return match ? match.id : "default"
}

export default function StudioPage({
  onNavigate,
  isDark,
  onToggleDark,
}: {
  onNavigate: (path: string) => void
  isDark: boolean
  onToggleDark: () => void
}) {
  const [style, setStyle] = useState<StyleId>(getInitialStyle)
  const [colorTheme, setColorTheme] = useState<ColorTheme>("zinc")
  const [radiusSize, setRadiusSize] = useState<RadiusSize>("md")
  const [activeSection, setActiveSection] = useState<SectionId>("essentials")
  const [compareDefault, setCompareDefault] = useState(false)
  const [loadedSection, setLoadedSection] = useState<{
    id: SectionId
    rows: ComponentRow[]
  } | null>(null)

  useEffect(() => {
    let active = true
    sectionLoaders[activeSection]().then((mod) => {
      if (active) {
        setLoadedSection({ id: activeSection, rows: mod.ROWS })
      }
    })
    return () => {
      active = false
    }
  }, [activeSection])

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

  const activeStyleMeta = STYLES.find((s) => s.id === style) ?? STYLES[0]
  const rows = loadedSection?.id === activeSection ? loadedSection.rows : null

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      {/* Compact Dev Studio Toolbar */}
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("/")}
              className="flex items-center gap-2 font-semibold tracking-tight text-foreground"
            >
              <PolycnLogo className="size-5 shrink-0" />
              <span className="text-sm">PolyCN Studio</span>
            </button>
            <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              dev workbench
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Style Selector */}
            <select
              value={style}
              onChange={(e) => {
                const next = e.target.value as StyleId
                setStyle(next)
                const url = new URL(window.location.href)
                url.searchParams.set("style", next)
                window.history.replaceState({}, "", url.toString())
              }}
              aria-label="Select style to preview"
              className="h-8 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground outline-none focus:border-primary"
            >
              {STYLES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label} ({s.id})
                </option>
              ))}
            </select>

            {/* Compare with default */}
            {style !== "default" && (
              <button
                type="button"
                onClick={() => setCompareDefault((c) => !c)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                  compareDefault
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                <Columns2 className="size-3.5" />
                <span>Compare Default</span>
              </button>
            )}

            {/* Color Circles */}
            <div className="flex items-center gap-1">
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

            {/* Radius S/M/L */}
            <div className="flex items-center gap-1" role="group" aria-label="Radius">
              {RADII.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRadiusSize(r.id)}
                  title={r.title}
                  className={`flex size-6 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                    radiusSize === r.id
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            {/* Dark/Light */}
            <button
              type="button"
              onClick={onToggleDark}
              aria-label="Toggle color mode"
              className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-1.5 px-4 pb-3 sm:px-6">
          {SECTIONS.map((sec) => {
            const active = activeSection === sec.id
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-foreground text-background"
                    : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {sec.label}{" "}
                <span className="font-mono text-[10px] opacity-70">
                  ({sec.components.length})
                </span>
              </button>
            )
          })}
        </div>
      </header>

      {/* Main Single-Style Preview Grid */}
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              {activeStyleMeta.label} —{" "}
              {SECTIONS.find((s) => s.id === activeSection)?.label}
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Editing{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">
                registry/designs/{style}/*.ts
              </code>{" "}
              hot-reloads this workbench automatically when running{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">
                pnpm dev:style {style}
              </code>
              .
            </p>
          </div>
        </div>

        {!rows ? (
          <div className="py-16 text-center text-sm text-muted-foreground">
            Loading section...
          </div>
        ) : (
          <div className="space-y-4">
            {rows.map((row) => (
              <div
                key={row.id}
                className="overflow-hidden rounded-xl border border-border/80 bg-card/40"
              >
                <div className="flex items-center justify-between border-b border-border/60 bg-muted/30 px-4 py-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-foreground">
                      {row.title}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {row.primitive}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    registry/designs/{style}/{row.id}.ts
                  </span>
                </div>

                <div
                  className={`grid ${
                    compareDefault && style !== "default"
                      ? "grid-cols-1 divide-y md:grid-cols-2 md:divide-x md:divide-y-0"
                      : "grid-cols-1"
                  }`}
                >
                  {compareDefault && style !== "default" && (
                    <div className="flex min-h-36 flex-col justify-center bg-background p-6">
                      <span className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        default (baseline)
                      </span>
                      <div className="flex w-full items-center justify-center">
                        {row.renderCell("default")}
                      </div>
                    </div>
                  )}

                  <div
                    className={`flex min-h-36 flex-col justify-center p-6 ${activeStyleMeta.cellBg}`}
                  >
                    {compareDefault && style !== "default" && (
                      <span className="mb-3 font-mono text-[10px] uppercase tracking-wider text-primary">
                        {style}
                      </span>
                    )}
                    <div className="flex w-full items-center justify-center">
                      {row.renderCell(style)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
