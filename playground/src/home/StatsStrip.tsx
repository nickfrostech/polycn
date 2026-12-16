import { Heart, Layers, LayoutGrid, Package } from "lucide-react"

import type { StyleKit } from "../website/kits"

const STATS = [
  {
    value: "5",
    label: "DESIGN STYLES",
    icon: Layers,
    accent: "text-primary",
  },
  {
    value: "68",
    label: "UI COMPONENTS",
    icon: LayoutGrid,
    accent: "text-emerald-500",
  },
  {
    value: "340",
    label: "REGISTRY ITEMS",
    icon: Package,
    accent: "text-sky-500",
  },
  {
    value: "Free",
    label: "& OPEN SOURCE",
    icon: Heart,
    accent: "text-rose-500",
  },
]

export function StatsStrip({ kit }: { kit: StyleKit }) {
  const { Card } = kit

  return (
    <section className="relative z-10 -mt-12 bg-[linear-gradient(to_bottom,transparent_0%,var(--background)_24%,var(--background)_76%,transparent_100%)] pt-16 pb-16 sm:pb-20">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {STATS.map((stat) => {
            const Icon = stat.icon
            return (
              <Card.Card
                key={stat.label}
                className="flex flex-col items-center justify-center px-5 py-8 text-center transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span
                  className={`mb-4 inline-flex size-10 items-center justify-center rounded-lg border border-border/70 bg-muted/50 ${stat.accent}`}
                >
                  <Icon className="size-4" />
                </span>
                <p className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                  {stat.label}
                </p>
              </Card.Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
