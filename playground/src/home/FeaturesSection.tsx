import {
  Code2,
  Contrast,
  Layers,
  Paintbrush,
  Sparkles,
  Type,
} from "lucide-react"

import type { StyleKit } from "../website/kits"

const FEATURES = [
  {
    title: "Color Control",
    description:
      "Swap OKLCH accent palettes, dark mode, and surface contrast across every component instantaneously.",
    icon: Paintbrush,
  },
  {
    title: "Five Distinct Styles",
    description:
      "Move seamlessly between Default, Frosted, Crystal, Brutal, and Vanguard without rewriting JSX.",
    icon: Type,
  },
  {
    title: "Tailwind v4 & Base UI",
    description:
      "Built on accessible @base-ui/react primitives compiled to clean Tailwind CSS v4 utilities.",
    icon: Code2,
  },
  {
    title: "Detailed Properties",
    description:
      "Fine-tune radius, borders, glass blur, shadows, and HUD chamfers from one recipe layer.",
    icon: Layers,
  },
  {
    title: "100% shadcn Parity",
    description:
      "All 68 components install cleanly into your ui/ folder with full transitive dependency support.",
    icon: Contrast,
  },
  {
    title: "Built for AI Workflows",
    description:
      "Copy a ready-made prompt for Claude Code, Cursor, Codex, or Antigravity and ship any vibe fast.",
    icon: Sparkles,
    badge: "AI",
  },
]

export function FeaturesSection({ kit }: { kit: StyleKit }) {
  const { Badge, Card } = kit

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left Sticky-style Heading Column */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight leading-tight sm:text-4xl">
            <span className="block text-foreground">Powerful Tools</span>
            <span className="block text-muted-foreground">
              For Total Control
            </span>
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Everything developers and AI agents need to craft cohesive,
            style-swappable interfaces without design lock-in.
          </p>
        </div>

        {/* Right 2x3 Feature Cards Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FEATURES.map((feat) => {
            const Icon = feat.icon
            return (
              <Card.Card key={feat.title} className="p-5 sm:p-6">
                <div className="mb-4 inline-flex size-9 items-center justify-center rounded-lg bg-muted text-foreground">
                  <Icon className="size-4" />
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground sm:text-base">
                    {feat.title}
                  </h3>
                  {feat.badge && (
                    <Badge.Badge variant="secondary">{feat.badge}</Badge.Badge>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {feat.description}
                </p>
              </Card.Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
