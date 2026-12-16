import { useEffect, useMemo, useState, type ReactNode } from "react"
import { Check, ChevronDown, Copy, Search } from "lucide-react"

import { SiteHeader } from "../components/SiteHeader"
import { SORTED_COMPONENTS } from "./component-loader"

export interface TocItem {
  id: string
  label: string
}

export const DOC_SECTIONS = [
  { label: "Introduction", path: "/docs" },
  { label: "Story", path: "/docs/story" },
  { label: "Components", path: "/components" },
  { label: "Installation", path: "/docs/installation" },
  { label: "Theming", path: "/docs/theming" },
  { label: "CLI", path: "/docs/cli" },
]

const OTHER_SECTIONS = [
  { label: "Esvigy Illustrations", path: "/docs/esvigy" },
]

export function CodeBlock({
  code,
  filename,
}: {
  code: string
  filename?: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border/80 bg-muted/30">
      <div className="flex items-center justify-between border-b border-border/60 px-3.5 py-2">
        <span className="font-mono text-[11px] text-muted-foreground">
          {filename ?? "terminal"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-card/80 px-2 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? (
            <>
              <Check className="size-3 text-emerald-500" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground/90">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export function DocsShell({
  pathname,
  activeComponentId,
  tocItems,
  onNavigate,
  isDark,
  onToggleDark,
  children,
}: {
  pathname: string
  activeComponentId?: string
  tocItems: TocItem[]
  onNavigate: (path: string) => void
  isDark: boolean
  onToggleDark: () => void
  children: ReactNode
}) {
  const [sidebarFilter, setSidebarFilter] = useState("")
  const [activeToc, setActiveToc] = useState(tocItems[0]?.id ?? "")

  useEffect(() => {
    if (tocItems.length === 0) return
    const onScroll = () => {
      let current = tocItems[0].id
      for (const item of tocItems) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= 160) {
          current = item.id
        }
      }
      setActiveToc(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [tocItems])

  const filteredList = useMemo(() => {
    const q = sidebarFilter.trim().toLowerCase()
    if (!q) return SORTED_COMPONENTS
    return SORTED_COMPONENTS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.sectionLabel.toLowerCase().includes(q)
    )
  }, [sidebarFilter])

  const headerSection = pathname.startsWith("/components")
    ? "/components"
    : "/docs"

  return (
    <div className="min-h-screen w-full bg-background pt-14 text-foreground">
      <SiteHeader
        pathname={headerSection}
        onNavigate={onNavigate}
        isDark={isDark}
        onToggleDark={onToggleDark}
      />

      <div className="flex w-full items-start gap-8 px-4 sm:px-6 lg:px-10">
        {/* LEFT COLUMN: Sections + Alphabetical Components Sidebar */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 flex-col py-6 pr-3 lg:flex xl:w-64">
          <nav
            aria-label="Sidebar navigation"
            className="flex flex-1 flex-col overflow-y-auto pr-1"
          >
            {/* Sections Group */}
            <div className="mb-6">
              <p className="mb-2 px-2.5 text-xs font-semibold tracking-wide text-foreground">
                Sections
              </p>
              <div className="space-y-0.5">
                {DOC_SECTIONS.map((sec) => {
                  const isActive =
                    sec.path === "/components"
                      ? pathname === "/components"
                      : pathname === sec.path
                  return (
                    <button
                      key={sec.path}
                      type="button"
                      onClick={() => onNavigate(sec.path)}
                      className={`flex w-full items-center rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                        isActive
                          ? "bg-muted font-semibold text-foreground"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      }`}
                    >
                      {sec.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Components A–Z Group */}
            <div className="mb-2.5 flex items-center justify-between px-2.5">
              <button
                type="button"
                onClick={() => onNavigate("/components")}
                className="text-xs font-semibold tracking-wide text-foreground hover:underline"
              >
                Components
              </button>
              <span className="font-mono text-[11px] text-muted-foreground">
                {SORTED_COMPONENTS.length}
              </span>
            </div>

            <div className="relative mb-3 px-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={sidebarFilter}
                onChange={(e) => setSidebarFilter(e.target.value)}
                placeholder="Filter A–Z..."
                aria-label="Filter components"
                className="h-8 w-full rounded-lg border border-border/80 bg-muted/40 pr-2.5 pl-8 text-xs text-foreground outline-none transition-colors focus:border-primary"
              />
            </div>

            <div className="space-y-0.5">
              {filteredList.map((comp) => {
                const isActive = comp.id === activeComponentId
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => onNavigate(`/components/${comp.id}`)}
                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                      isActive
                        ? "bg-muted font-semibold text-foreground"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    }`}
                  >
                    <span className="truncate">{comp.title}</span>
                  </button>
                )
              })}
              {filteredList.length === 0 && (
                <p className="px-2.5 py-4 text-xs text-muted-foreground">
                  No matches
                </p>
              )}
            </div>

            {/* Other / Ecosystem Group */}
            <div className="mt-6 border-t border-border/60 pt-5">
              <p className="mb-2 px-2.5 text-xs font-semibold tracking-wide text-foreground">
                Other
              </p>
              <div className="space-y-0.5">
                {OTHER_SECTIONS.map((item) => {
                  const isActive = pathname === item.path
                  return (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => onNavigate(item.path)}
                      className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                        isActive
                          ? "bg-muted font-semibold text-foreground"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </nav>
        </aside>

        {/* MIDDLE COLUMN: Centered Max-Width Main Content */}
        <main className="min-w-0 flex-1 pb-24">
          <div className="mx-auto w-full max-w-4xl">
            {/* Mobile Page / Component Picker (< lg) */}
            <div className="pt-4 lg:hidden">
              <label className="relative block">
                <span className="sr-only">Jump to page or component</span>
                <select
                  value={
                    activeComponentId
                      ? `/components/${activeComponentId}`
                      : pathname
                  }
                  onChange={(e) => onNavigate(e.target.value)}
                  className="h-9 w-full appearance-none rounded-lg border border-border bg-card pr-9 pl-3 text-xs font-medium text-foreground outline-none focus:border-primary"
                >
                  <optgroup label="Sections">
                    {DOC_SECTIONS.map((sec) => (
                      <option key={sec.path} value={sec.path}>
                        {sec.label}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Components">
                    {SORTED_COMPONENTS.map((comp) => (
                      <option key={comp.id} value={`/components/${comp.id}`}>
                        {comp.title}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Other">
                    {OTHER_SECTIONS.map((item) => (
                      <option key={item.path} value={item.path}>
                        {item.label}
                      </option>
                    ))}
                  </optgroup>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
              </label>
            </div>

            {children}
          </div>
        </main>

        {/* RIGHT COLUMN: On This Page */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-44 shrink-0 py-6 pl-4 xl:block">
          {tocItems.length > 0 && (
            <>
              <p className="mb-3 text-xs font-semibold text-foreground">
                On This Page
              </p>
              <ul className="space-y-1.5 border-l border-border/70 text-xs">
                {tocItems.map((item) => {
                  const isActive = activeToc === item.id
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setActiveToc(item.id)}
                        className={`-ml-px block border-l-2 py-1 pl-3 transition-colors ${
                          isActive
                            ? "border-primary font-medium text-foreground"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </>
          )}
        </aside>
      </div>
    </div>
  )
}
