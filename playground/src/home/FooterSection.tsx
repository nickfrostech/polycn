import { PolycnLogo } from "../components/PolycnLogo"
import { STYLES, type StyleId } from "../sections/types"

const CURRENT_YEAR = new Date().getFullYear()

export function FooterSection({
  onNavigate,
  onSelectStyle,
}: {
  onNavigate: (path: string) => void
  onSelectStyle?: (style: StyleId) => void
}) {
  return (
    <footer className="w-full border-t border-border/60 bg-background/70">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-3 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <PolycnLogo className="size-6 shrink-0 text-foreground" />
            <span className="text-sm font-semibold">PolyCN</span>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            Polymorphic UI component ecosystem built on Base UI & Tailwind CSS
            v4. Designed for developers and AI workflows.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Design Styles
          </p>
          <ul className="space-y-2 text-xs text-muted-foreground">
            {STYLES.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (onSelectStyle) {
                      onSelectStyle(s.id)
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    } else {
                      onNavigate("/components")
                    }
                  }}
                  className="transition-colors hover:text-foreground"
                >
                  {s.label} — {s.category}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Resources
          </p>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li>
              <button
                type="button"
                onClick={() => onNavigate("/docs")}
                className="transition-colors hover:text-foreground"
              >
                Documentation
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("/components")}
                className="transition-colors hover:text-foreground"
              >
                Components
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("/examples")}
                className="transition-colors hover:text-foreground"
              >
                Examples
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("/docs/contributing")}
                className="transition-colors hover:text-foreground"
              >
                Contribute a Style
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
            CLI Quickstart
          </p>
          <div className="space-y-1.5 font-mono text-[11px] text-muted-foreground">
            <div>pnpm dlx polycn init</div>
            <div>pnpm dlx polycn add button</div>
            <div>pnpm dlx polycn switch crystal</div>
          </div>
        </div>
      </div>

      <div className="border-t border-border/50">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:px-6 lg:px-8">
          <span>© {CURRENT_YEAR} PolyCN. Open source MIT.</span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href="https://esvigy.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              Illustrations by <span className="font-medium text-foreground">Esvigy</span>
            </a>
            <span>·</span>
            <span>68 components · 5 styles · 340 static registry items</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
