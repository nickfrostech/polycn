import { useState } from "react"
import {
  ActionCreate,
  EmptyBox,
  EmptyFolder,
  NotFoundRobot,
  SearchNotFound,
  StatusSuccess,
} from "@esvigy/react"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

import {
  CodeBlock,
  DocsShell,
  type TocItem,
} from "../components-page/DocsShell"
import type { ColorTheme } from "../home/StyleDock"
import { STYLES } from "../sections/types"

type DocSlug =
  | "introduction"
  | "story"
  | "installation"
  | "theming"
  | "cli"
  | "contributing"
  | "esvigy"

const ESVIGY_SAMPLES = [
  { name: "EmptyFolder", label: "Empty Folder", Component: EmptyFolder },
  { name: "EmptyBox", label: "Empty Box", Component: EmptyBox },
  { name: "NotFoundRobot", label: "404 Robot", Component: NotFoundRobot },
  { name: "SearchNotFound", label: "No Results", Component: SearchNotFound },
  { name: "ActionCreate", label: "Create Action", Component: ActionCreate },
  { name: "StatusSuccess", label: "Success State", Component: StatusSuccess },
]

const SAMPLE_PALETTES: { id: ColorTheme; label: string; swatch: string }[] = [
  { id: "zinc", label: "Zinc", swatch: "bg-neutral-800 dark:bg-neutral-200" },
  { id: "violet", label: "Violet", swatch: "bg-purple-600" },
  { id: "emerald", label: "Emerald", swatch: "bg-emerald-600" },
  { id: "amber", label: "Amber", swatch: "bg-amber-500" },
  { id: "rose", label: "Rose", swatch: "bg-rose-500" },
]

function resolveSlug(pathname: string): DocSlug {
  const clean = pathname.replace(/\/+$/, "")
  if (clean === "/docs/story") return "story"
  if (clean === "/docs/installation") return "installation"
  if (clean === "/docs/theming") return "theming"
  if (clean === "/docs/cli") return "cli"
  if (clean === "/docs/contributing") return "contributing"
  if (clean === "/docs/esvigy") return "esvigy"
  return "introduction"
}

const TOC_BY_SLUG: Record<DocSlug, TocItem[]> = {
  introduction: [
    { id: "overview", label: "Overview" },
    { id: "styles", label: "5 Design Styles" },
    { id: "principles", label: "Core Principles" },
  ],
  story: [
    { id: "why-polycn", label: "Why PolyCN" },
    { id: "architecture", label: "How It Works" },
    { id: "ai-workflows", label: "Built for AI & Devs" },
  ],
  installation: [
    { id: "prerequisites", label: "Prerequisites" },
    { id: "init", label: "Initialize PolyCN" },
    { id: "add-components", label: "Add Components" },
    { id: "shadcn-cli", label: "Using shadcn CLI" },
    { id: "esvigy", label: "Companion Illustrations" },
    { id: "ai-setup", label: "AI Prompt" },
  ],
  theming: [
    { id: "style-switching", label: "Switching Styles" },
    { id: "color-palettes", label: "Color Palettes" },
    { id: "radius-presets", label: "Radius Presets" },
    { id: "css-tokens", label: "CSS Tokens" },
  ],
  cli: [
    { id: "init-cmd", label: "polycn init" },
    { id: "add-cmd", label: "polycn add" },
    { id: "switch-cmd", label: "polycn switch" },
    { id: "list-cmd", label: "polycn list" },
    { id: "env-vars", label: "Custom Registry" },
  ],
  contributing: [
    { id: "scaffold", label: "1. Scaffold a Style" },
    { id: "studio", label: "2. Live Studio Preview" },
    { id: "guidelines", label: "3. Style Guidelines" },
    { id: "validate", label: "4. Validate & Build" },
    { id: "commands", label: "Workspace Commands" },
  ],
  esvigy: [
    { id: "samples", label: "Live Samples" },
    { id: "install", label: "Installation" },
    { id: "usage", label: "Usage with PolyCN" },
  ],
}

const NAV_ORDER: { slug: DocSlug; label: string; path: string }[] = [
  { slug: "introduction", label: "Introduction", path: "/docs" },
  { slug: "story", label: "Story", path: "/docs/story" },
  { slug: "installation", label: "Installation", path: "/docs/installation" },
  { slug: "theming", label: "Theming", path: "/docs/theming" },
  { slug: "cli", label: "CLI", path: "/docs/cli" },
  { slug: "contributing", label: "Contribute a Style", path: "/docs/contributing" },
  { slug: "esvigy", label: "Esvigy Illustrations", path: "/docs/esvigy" },
]

export default function DocsPage({
  pathname,
  onNavigate,
  isDark,
  onToggleDark,
}: {
  pathname: string
  onNavigate: (path: string) => void
  isDark: boolean
  onToggleDark: () => void
}) {
  const slug = resolveSlug(pathname)
  const [esvigyAnimated, setEsvigyAnimated] = useState(true)
  const [samplePalette, setSamplePalette] = useState<ColorTheme>("zinc")

  const applySamplePalette = (next: ColorTheme) => {
    setSamplePalette(next)
    const root = document.documentElement
    if (next === "zinc") {
      root.removeAttribute("data-theme")
    } else {
      root.setAttribute("data-theme", next)
    }
  }
  const tocItems = TOC_BY_SLUG[slug]
  const orderIdx = NAV_ORDER.findIndex((n) => n.slug === slug)
  const prev = orderIdx > 0 ? NAV_ORDER[orderIdx - 1] : null
  const next =
    orderIdx >= 0 && orderIdx < NAV_ORDER.length - 1
      ? NAV_ORDER[orderIdx + 1]
      : null

  return (
    <DocsShell
      pathname={pathname}
      tocItems={tocItems}
      onNavigate={onNavigate}
      isDark={isDark}
      onToggleDark={onToggleDark}
    >
      <article className="pt-8">
        {slug === "introduction" && (
          <>
            <p className="text-xs text-muted-foreground">Docs / Introduction</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Introduction
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              PolyCN is a polymorphic UI component ecosystem built on{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                @base-ui/react
              </code>{" "}
              and Tailwind CSS v4. Every component ships in{" "}
              <strong className="font-medium text-foreground">
                five distinct design styles
              </strong>{" "}
              behind one identical React API.
            </p>

            <section id="overview" className="mt-10 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Overview
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Like shadcn/ui, PolyCN is not an opaque npm UI package—you copy
                clean TypeScript components directly into your project so you
                own every line of code. Unlike single-aesthetic libraries,
                PolyCN compiles all 68 components across 5 complete visual
                languages into a static shadcn-compatible JSON registry (340
                ready-to-install items).
              </p>
              <CodeBlock
                filename="Quickstart"
                code={`pnpm dlx polycn init --style default
pnpm dlx polycn add button card dialog
pnpm dlx polycn switch brutal`}
              />
            </section>

            <section id="styles" className="mt-12 scroll-mt-24 space-y-4">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                5 Design Styles
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Every single component is guaranteed to exist in every style, so
                switching styles never breaks imports or leaves unstyled
                stragglers.
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {STYLES.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-xl border border-border/80 bg-card/60 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-foreground">
                        {s.label}
                      </span>
                      <span className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground uppercase">
                        {s.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      {s.tagline}
                    </p>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => onNavigate("/docs/contributing")}
                  className="group rounded-xl border border-dashed border-border bg-card/40 p-4 text-left transition-colors hover:border-primary/60 hover:bg-muted/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground group-hover:text-primary">
                      + Community Styles
                    </span>
                    <span className="rounded bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary uppercase">
                      open
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Create &amp; contribute your own 68-component design system
                    with <code className="font-mono text-foreground">pnpm style:new</code>.
                  </p>
                </button>
              </div>
            </section>

            <section id="principles" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Core Principles
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                <li>
                  <strong className="font-medium text-foreground">
                    100% API Parity:
                  </strong>{" "}
                  All 68 components keep identical props, slots, and Base UI
                  accessibility semantics across every style.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Zero Runtime Overhead:
                  </strong>{" "}
                  Styles are compiled at registry build time into pure Tailwind
                  CSS v4 utility classes.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    AI-Native Workflow:
                  </strong>{" "}
                  Give your AI coding agent one prompt to scaffold features
                  first and explore aesthetics later.
                </li>
              </ul>
            </section>
          </>
        )}

        {slug === "story" && (
          <>
            <p className="text-xs text-muted-foreground">Docs / Story</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              The Story Behind PolyCN
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Most teams and AI-assisted builders know what their app should{" "}
              <em>do</em> long before they know how it should <em>look</em>.
            </p>

            <section id="why-polycn" className="mt-10 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Why PolyCN Exists
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Traditionally, picking a visual direction early meant committing
                your whole codebase to one component library&apos;s styling
                conventions. Switching from a minimal dashboard to glassmorphism
                or neo-brutalism meant manually rewriting dozens of component
                files. PolyCN solves this by treating visual design as a
                swappable compilation target rather than a one-way decision.
              </p>
            </section>

            <section id="architecture" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                How It Works
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Each component in PolyCN is split into two layers:
              </p>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                <li>
                  <strong className="font-medium text-foreground">
                    Behavior Templates:
                  </strong>{" "}
                  Headless Base UI primitives, keyboard navigation, ARIA
                  attributes, and typed React props.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Style Recipes:
                  </strong>{" "}
                  Per-style slot classes and variants for{" "}
                  <code className="font-mono text-xs text-foreground">
                    default
                  </code>
                  ,{" "}
                  <code className="font-mono text-xs text-foreground">
                    frosted
                  </code>
                  ,{" "}
                  <code className="font-mono text-xs text-foreground">
                    crystal
                  </code>
                  ,{" "}
                  <code className="font-mono text-xs text-foreground">
                    brutal
                  </code>
                  , and{" "}
                  <code className="font-mono text-xs text-foreground">
                    vanguard
                  </code>
                  .
                </li>
              </ul>
              <p className="text-sm leading-relaxed text-muted-foreground">
                At build time,{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  @polycn/generator
                </code>{" "}
                validates every slot and emits clean, standalone TSX files plus
                shadcn-compatible JSON items—so your app ships zero generator
                runtime.
              </p>
            </section>

            <section id="ai-workflows" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Built for AI & Developers
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Because every style shares the exact same component names and
                props, coding agents like Claude Code, Cursor, Codex, and
                Antigravity can build complete pages once—and you can run a
                single{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  polycn switch
                </code>{" "}
                command to preview or ship an entirely different aesthetic.
              </p>
            </section>
          </>
        )}

        {slug === "installation" && (
          <>
            <p className="text-xs text-muted-foreground">Docs / Installation</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Installation
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Get PolyCN running in your React + Tailwind CSS v4 project in
              under a minute.
            </p>

            <section
              id="prerequisites"
              className="mt-10 scroll-mt-24 space-y-3"
            >
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Prerequisites
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                <li>React 18+ or React 19</li>
                <li>Tailwind CSS v4</li>
                <li>
                  TypeScript path alias{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                    @/*
                  </code>{" "}
                  configured in{" "}
                  <code className="font-mono text-xs text-foreground">
                    tsconfig.json
                  </code>
                </li>
              </ul>
            </section>

            <section id="init" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                1. Initialize PolyCN
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Run{" "}
                <code className="font-mono text-xs text-foreground">
                  polycn init
                </code>{" "}
                in your project root to choose your initial style and configure
                your registry settings in{" "}
                <code className="font-mono text-xs text-foreground">
                  polycn.json
                </code>
                .
              </p>
              <CodeBlock
                filename="pnpm"
                code="pnpm dlx polycn init --style default"
              />
            </section>

            <section
              id="add-components"
              className="mt-12 scroll-mt-24 space-y-3"
            >
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                2. Add Components
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Install any of the 68 components on demand. Transitive
                dependencies (for example,{" "}
                <code className="font-mono text-xs text-foreground">
                  button
                </code>{" "}
                inside{" "}
                <code className="font-mono text-xs text-foreground">
                  alert-dialog
                </code>
                ) are automatically resolved in your active style.
              </p>
              <CodeBlock
                filename="pnpm"
                code="pnpm dlx polycn add button card input dialog table"
              />
            </section>

            <section id="shadcn-cli" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                3. Using the shadcn CLI Directly
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                PolyCN emits standard shadcn v3 registry JSON, so you can also
                install any style/component directly with{" "}
                <code className="font-mono text-xs text-foreground">
                  shadcn@latest
                </code>
                :
              </p>
              <CodeBlock
                filename="pnpm"
                code="pnpm dlx shadcn@latest add https://polycn.vercel.app/r/crystal/button.json"
              />
            </section>

            <section id="esvigy" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                4. Companion Illustrations with Esvigy
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Pair PolyCN&apos;s{" "}
                <code className="font-mono text-xs text-foreground">Empty</code>{" "}
                and onboarding surfaces with{" "}
                <a
                  href="https://esvigy.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                >
                  Esvigy
                </a>{" "}
                (
                <code className="font-mono text-xs text-foreground">
                  @esvigy/react
                </code>
                ). Binding{" "}
                <code className="font-mono text-xs text-foreground">
                  color=&quot;var(--primary)&quot;
                </code>{" "}
                makes illustrations automatically recolor across PolyCN&apos;s
                color palettes and dark mode:
              </p>
              <CodeBlock
                filename="EmptyState.tsx"
                code={`import { EmptyFolder } from "@esvigy/react"
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export function EmptyProjects() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <EmptyFolder animated color="var(--primary)" secondaryColor="var(--muted)" className="size-24" />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
      </EmptyHeader>
    </Empty>
  )
}`}
              />
            </section>

            <section id="ai-setup" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                5. Install with an AI Coding Agent
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Paste this prompt into Claude Code, Cursor, Codex, Antigravity,
                or any coding assistant to set up PolyCN automatically:
              </p>
              <CodeBlock
                filename="AI prompt"
                code={`Set up PolyCN (Base UI + Tailwind CSS v4) in this project:

1. Initialize PolyCN: pnpm dlx polycn init --style default
2. Install UI components on demand: pnpm dlx polycn add button card input dialog
3. Use Base UI conventions (render prop instead of asChild) and keep all components importable from "@/components/ui/*".
4. Whenever I ask to change the look, run: pnpm dlx polycn switch <default|frosted|crystal|brutal|vanguard>`}
              />
            </section>
          </>
        )}

        {slug === "theming" && (
          <>
            <p className="text-xs text-muted-foreground">Docs / Theming</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Theming
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Combine any of the 5 design styles with OKLCH color palettes,
              dark mode, and global border-radius presets.
            </p>

            <section
              id="style-switching"
              className="mt-10 scroll-mt-24 space-y-3"
            >
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Switching Styles
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Hot-swap every installed component in your project to another
                style without changing a single import path:
              </p>
              <CodeBlock
                filename="pnpm"
                code={`pnpm dlx polycn switch frosted
pnpm dlx polycn switch crystal
pnpm dlx polycn switch brutal
pnpm dlx polycn switch vanguard`}
              />
            </section>

            <section
              id="color-palettes"
              className="mt-12 scroll-mt-24 space-y-3"
            >
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Color Palettes & Dark Mode
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Toggle dark mode with the{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  .dark
                </code>{" "}
                class on{" "}
                <code className="font-mono text-xs text-foreground">
                  &lt;html&gt;
                </code>
                , and switch accent palettes via{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  data-theme=&quot;violet | emerald | amber | rose&quot;
                </code>{" "}
                (omit for Zinc).
              </p>
            </section>

            <section
              id="radius-presets"
              className="mt-12 scroll-mt-24 space-y-3"
            >
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Radius Presets
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Control corner rounding globally across{" "}
                <code className="font-mono text-xs text-foreground">
                  default
                </code>
                ,{" "}
                <code className="font-mono text-xs text-foreground">
                  frosted
                </code>
                ,{" "}
                <code className="font-mono text-xs text-foreground">
                  crystal
                </code>
                , and{" "}
                <code className="font-mono text-xs text-foreground">
                  brutal
                </code>{" "}
                by setting{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  data-radius=&quot;sm | md | lg&quot;
                </code>{" "}
                on{" "}
                <code className="font-mono text-xs text-foreground">
                  &lt;html&gt;
                </code>
                .
              </p>
            </section>

            <section id="css-tokens" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                CSS Tokens
              </h2>
              <CodeBlock
                filename="src/index.css"
                code={`:root {
  --background: oklch(0.99 0.002 240);
  --foreground: oklch(0.14 0 0);
  --primary: oklch(0.20 0 0);
  --primary-foreground: oklch(0.99 0 0);
  --border: oklch(0.88 0.005 240);
  --poly-brutal-radius: 0px;
}

[data-theme="violet"] {
  --primary: oklch(0.50 0.26 290);
  --primary-foreground: oklch(0.99 0 0);
}`}
              />
            </section>
          </>
        )}

        {slug === "cli" && (
          <>
            <p className="text-xs text-muted-foreground">Docs / CLI</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              CLI Reference
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The zero-dependency{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                polycn
              </code>{" "}
              CLI manages initialization, component installation, and full-app
              style switching.
            </p>

            <section id="init-cmd" className="mt-10 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                polycn init
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Creates{" "}
                <code className="font-mono text-xs text-foreground">
                  polycn.json
                </code>{" "}
                with your selected style and registry URL.
              </p>
              <CodeBlock
                filename="terminal"
                code="pnpm dlx polycn init --style brutal"
              />
            </section>

            <section id="add-cmd" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                polycn add
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Installs one or more components (plus their style-scoped
                dependencies) via the shadcn registry resolver.
              </p>
              <CodeBlock
                filename="terminal"
                code={`pnpm dlx polycn add button card dialog
pnpm dlx polycn add button --style crystal --overwrite`}
              />
            </section>

            <section id="switch-cmd" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                polycn switch
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Re-installs all currently tracked components in a new design
                style and updates{" "}
                <code className="font-mono text-xs text-foreground">
                  polycn.json
                </code>
                .
              </p>
              <CodeBlock
                filename="terminal"
                code="pnpm dlx polycn switch vanguard"
              />
            </section>

            <section id="list-cmd" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                polycn list
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Lists all 68 available components and marks which ones are
                installed in your workspace.
              </p>
              <CodeBlock filename="terminal" code="pnpm dlx polycn list" />
            </section>

            <section id="env-vars" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Custom & Self-Hosted Registry
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Point the generator or CLI at your own domain or local HTTP
                server using{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  POLYCN_REGISTRY_URL
                </code>
                :
              </p>
              <CodeBlock
                filename="terminal"
                code="POLYCN_REGISTRY_URL=http://localhost:4173/r pnpm dlx polycn add button"
              />
            </section>
          </>
        )}

        {slug === "contributing" && (
          <>
            <p className="text-xs text-muted-foreground">
              Docs / Contribute a Style
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Contribute a Style
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              PolyCN is open to community-designed visual styles. Because every
              component separates Base UI behavior from visual slot recipes, you
              can author a brand-new design system in Tailwind CSS v4 without
              writing component logic.
            </p>

            <section id="scaffold" className="mt-10 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                1. Scaffold Your Style
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Fork the repository, clone your fork, and run the interactive
                scaffolder. It walks you through picking your style slug,
                display name, category, GitHub handle, and description—then
                generates{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  registry/designs/&lt;your-style-slug&gt;/
                </code>{" "}
                with{" "}
                <code className="font-mono text-xs text-foreground">
                  tokens.ts
                </code>{" "}
                and all 68 starter recipes:
              </p>
              <CodeBlock
                filename="pnpm"
                code={`# Interactive wizard (recommended)
pnpm style:new

# Or pass flags directly
pnpm style:new <your-style-slug> --label="<Your Style Name>" --category=<category> --author="@<your-github>"`}
              />
            </section>

            <section id="studio" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                2. Preview Live in Studio
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Launch the fast dev-only{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  /studio
                </code>{" "}
                workbench. It compiles only your style (68 components in under a
                second), watches{" "}
                <code className="font-mono text-xs text-foreground">
                  registry/designs/&lt;slug&gt;/
                </code>{" "}
                on save, and lets you compare side-by-side against{" "}
                <code className="font-mono text-xs text-foreground">
                  default
                </code>
                :
              </p>
              <CodeBlock
                filename="pnpm"
                code={`pnpm dev:style <your-style-slug>

# Or run without arguments for an interactive style picker:
pnpm dev:style`}
              />
            </section>

            <section id="guidelines" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                3. Style Guidelines
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                <li>
                  <strong className="font-medium text-foreground">
                    100% Component Parity:
                  </strong>{" "}
                  Every contributed style must implement all 68 components and
                  every required slot so{" "}
                  <code className="font-mono text-xs text-foreground">
                    polycn switch
                  </code>{" "}
                  never breaks an app.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Theme Tokens & Dark Mode:
                  </strong>{" "}
                  Use{" "}
                  <code className="font-mono text-xs text-foreground">
                    var(--primary)
                  </code>
                  ,{" "}
                  <code className="font-mono text-xs text-foreground">
                    var(--card)
                  </code>
                  , and{" "}
                  <code className="font-mono text-xs text-foreground">
                    var(--border)
                  </code>{" "}
                  so your style automatically adapts to all 5 color palettes and
                  dark mode.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Tailwind v4 Bracket Selectors:
                  </strong>{" "}
                  Use bracketed state variants like{" "}
                  <code className="font-mono text-xs text-foreground">
                    data-[open]:
                  </code>{" "}
                  and{" "}
                  <code className="font-mono text-xs text-foreground">
                    data-[checked]:
                  </code>
                  .
                </li>
              </ul>
            </section>

            <section id="validate" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                4. Validate &amp; Compile
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Before opening a pull request, run the strict completeness
                validator and registry compiler:
              </p>
              <CodeBlock
                filename="pnpm"
                code={`pnpm run validate:styles
pnpm run build:registry
pnpm run test`}
              />
            </section>

            <section id="commands" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Workspace Commands
              </h2>
              <div className="overflow-x-auto rounded-xl border border-border/80">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border/70 bg-muted/40 text-muted-foreground">
                    <tr>
                      <th className="px-3.5 py-2.5 font-medium">Command</th>
                      <th className="px-3.5 py-2.5 font-medium">What It Does</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {[
                      ["pnpm style:new", "Interactive wizard to scaffold a new style folder"],
                      ["pnpm dev:style <slug>", "Fast single-style watch + dev-only /studio workbench"],
                      ["pnpm validate:styles", "Checks 68/68 component & slot completeness"],
                      ["pnpm build:registry", "Compiles all styles to dist/r/ + playground/src/generated/"],
                      ["pnpm dev:playground", "Starts the full PolyCN website locally"],
                      ["pnpm build:playground", "Type-checks and builds the production site"],
                      ["pnpm build:cli", "Compiles the polycn CLI package"],
                      ["pnpm lint / pnpm test", "Runs oxlint and the Vitest smoke suite"],
                    ].map(([cmd, desc]) => (
                      <tr key={cmd}>
                        <td className="px-3.5 py-2 font-mono text-[11px] whitespace-nowrap text-foreground">
                          {cmd}
                        </td>
                        <td className="px-3.5 py-2 text-muted-foreground">
                          {desc}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {slug === "esvigy" && (
          <>
            <p className="text-xs text-muted-foreground">Other / Ecosystem</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Esvigy Illustrations
              </h1>
              <a
                href="https://esvigy.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span>Open Esvigy Studio</span>
                <ArrowUpRight className="size-3.5 text-muted-foreground" />
              </a>
            </div>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Need animated UI illustrations for empty states, 404 pages,
              onboarding, or feedback modals?{" "}
              <strong className="font-medium text-foreground">Esvigy</strong> is
              our go-to open-source illustration library—&ldquo;Lucide for
              illustrations&rdquo;—built to pair directly with PolyCN&apos;s CSS
              theme tokens.
            </p>

            {/* Live Interactive Illustration Samples */}
            <section id="samples" className="mt-10 scroll-mt-24 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  Live Samples
                </h2>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1">
                    {SAMPLE_PALETTES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => applySamplePalette(p.id)}
                        title={p.label}
                        aria-label={`Preview ${p.label} palette`}
                        className={`flex size-6 items-center justify-center rounded-full border transition-transform hover:scale-110 ${
                          samplePalette === p.id
                            ? "scale-110 border-foreground"
                            : "border-transparent"
                        }`}
                      >
                        <span className={`size-3.5 rounded-full ${p.swatch}`} />
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setEsvigyAnimated((a) => !a)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      esvigyAnimated
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {esvigyAnimated ? "Animated: On" : "Animated: Off"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {ESVIGY_SAMPLES.map(({ name, label, Component }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center justify-between rounded-xl border border-border/80 bg-card/60 p-5 text-center"
                  >
                    <div className="flex h-32 w-full items-center justify-center">
                      <Component
                        animated={esvigyAnimated}
                        color="var(--primary)"
                        secondaryColor="var(--muted)"
                        className="size-28"
                      />
                    </div>
                    <div className="mt-3 space-y-0.5">
                      <p className="text-xs font-semibold text-foreground">
                        {label}
                      </p>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        &lt;{name} /&gt;
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Installation */}
            <section id="install" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Installation
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Install the tree-shakable React package, or scaffold individual
                illustrations with zero dependencies using the Esvigy CLI:
              </p>
              <CodeBlock
                filename="pnpm"
                code={`# Package (React, Vue, and Svelte available)
pnpm add @esvigy/react

# Or copy single illustrations the shadcn way
pnpm dlx @esvigy/cli add`}
              />
            </section>

            {/* Usage with PolyCN */}
            <section id="usage" className="mt-12 scroll-mt-24 space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Usage with PolyCN
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Bind{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  color=&quot;var(--primary)&quot;
                </code>{" "}
                and{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                  secondaryColor=&quot;var(--muted)&quot;
                </code>{" "}
                so every illustration automatically adapts when users switch
                PolyCN palettes or toggle dark mode:
              </p>
              <CodeBlock
                filename="EmptyState.tsx"
                code={`import { NotFoundRobot } from "@esvigy/react"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export function NotFoundState() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <NotFoundRobot
            animated
            color="var(--primary)"
            secondaryColor="var(--muted)"
            className="size-28"
          />
        </EmptyMedia>
        <EmptyTitle>Page not found</EmptyTitle>
        <EmptyDescription>
          The resource you requested does not exist.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}`}
              />
            </section>
          </>
        )}

        {/* Prev / Next Doc Footer */}
        <div className="mt-14 flex items-center justify-between border-t border-border/70 pt-6">
          {prev ? (
            <button
              type="button"
              onClick={() => onNavigate(prev.path)}
              className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              <ArrowLeft className="size-3.5 text-muted-foreground" />
              <span>{prev.label}</span>
            </button>
          ) : (
            <span />
          )}

          {next ? (
            <button
              type="button"
              onClick={() => onNavigate(next.path)}
              className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              <span>{next.label}</span>
              <ArrowRight className="size-3.5 text-muted-foreground" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate("/components")}
              className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              <span>Browse Components</span>
              <ArrowRight className="size-3.5 text-muted-foreground" />
            </button>
          )}
        </div>
      </article>
    </DocsShell>
  )
}
