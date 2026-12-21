import { ArrowRight, Check } from "lucide-react"

import type { StyleId } from "../sections/types"
import type { StyleKit } from "../website/kits"
import { ConnectAiMenu } from "./ConnectAiMenu"

export function HeroSection({
  style,
  kit,
  onNavigate,
}: {
  style: StyleId
  kit: StyleKit | null
  onNavigate: (path: string) => void
}) {
  return (
    <section className="relative z-30">
      {/* Flushed-out Grid Background (clipped inside its own layer so dropdowns never clip) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="poly-hero-grid absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 pt-28 pb-20 text-center sm:px-6 sm:pt-36 sm:pb-28">
        <h1 className="text-5xl font-semibold tracking-tight text-foreground sm:text-7xl lg:text-[5.5rem] lg:leading-[1.04]">
          Ship Any{" "}
          <span className="font-editorial italic font-normal text-primary">
            Aesthetic
          </span>
          <br />
          <span className="text-foreground/85">With Your AI</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base font-normal leading-relaxed text-muted-foreground sm:text-xl">
          Not sure how your next app should look? Build with one Base UI
          contract and hot-swap between five complete design styles in real
          time.
        </p>

        {/* Style-aware CTA Row */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          {kit ? (
            <kit.Button.Button
              size="lg"
              onClick={() => onNavigate("/components")}
              className="h-11 gap-2 px-6"
            >
              <span>Browse Components</span>
              <ArrowRight className="size-4" />
            </kit.Button.Button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate("/components")}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-foreground px-6 text-sm font-medium text-background shadow-sm transition-opacity hover:opacity-90"
            >
              <span>Browse Components</span>
              <ArrowRight className="size-4" />
            </button>
          )}

          <ConnectAiMenu style={style} kit={kit} />

          {kit ? (
            <kit.Button.Button
              variant="outline"
              size="lg"
              onClick={() => onNavigate("/docs/contributing")}
              className="h-11 gap-2 px-6"
            >
              <span>Add Your Style</span>
            </kit.Button.Button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate("/docs/contributing")}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <span>Add Your Style</span>
            </button>
          )}
        </div>

        {/* Subtle Checkmark Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-xs text-muted-foreground sm:text-sm">
          {[
            "Real-time Style Preview",
            "Copy-Paste AI Prompts",
            "100% shadcn CLI Compatible",
          ].map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Check className="size-2.5 stroke-[2.5]" />
              </span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
