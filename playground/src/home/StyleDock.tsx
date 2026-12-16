import { STYLES, type StyleId } from "../sections/types"

export type ColorTheme = "zinc" | "violet" | "emerald" | "amber" | "rose"
export type RadiusSize = "sm" | "md" | "lg"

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

export function StyleDock({
  style,
  onStyleChange,
  colorTheme,
  onColorChange,
  radiusSize,
  onRadiusChange,
  loading,
}: {
  style: StyleId
  onStyleChange: (next: StyleId) => void
  colorTheme: ColorTheme
  onColorChange: (next: ColorTheme) => void
  radiusSize: RadiusSize
  onRadiusChange: (next: RadiusSize) => void
  loading: boolean
}) {
  return (
    <div id="showcase" className="mx-auto w-full max-w-4xl px-4 pt-8 pb-2 sm:px-6">
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
        {/* Underline Style Tabs (matches dashboard preview bar) */}
        <div className="flex flex-wrap items-center justify-center gap-5">
          {STYLES.map((s) => {
            const active = style === s.id
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onStyleChange(s.id)}
                className={`relative pb-2 text-sm font-medium transition-colors ${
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
              onClick={() => onColorChange(p.id)}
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

        {/* Radius Switcher (Small / Medium / Large across all styles) */}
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
                onClick={() => onRadiusChange(r.id)}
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

      {/* Zero-layout-shift left-to-right loading line */}
      <div
        aria-hidden={!loading}
        className="mx-auto mt-2 h-0.5 w-full max-w-md overflow-hidden rounded-full bg-transparent"
      >
        {loading && (
          <div className="poly-loading-bar h-full w-1/3 rounded-full bg-primary" />
        )}
      </div>
    </div>
  )
}
