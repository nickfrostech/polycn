import { useState } from "react"
import { ArrowRight, Check, Copy, Terminal } from "lucide-react"

import type { StyleId } from "../sections/types"
import type { StyleKit } from "../website/kits"

export function CtaSection({
  kit,
  style,
  onNavigate,
}: {
  kit: StyleKit
  style: StyleId
  onNavigate: (path: string) => void
}) {
  const [copied, setCopied] = useState(false)
  const cmd = `pnpm dlx polycn init --style ${style}`
  const { Card } = kit

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cmd)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 lg:py-28">
      <Card.Card className="p-8 text-center sm:p-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
          Start Building Today
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          One codebase.{" "}
          <span className="font-editorial italic font-normal text-primary">
            Infinite
          </span>{" "}
          visual directions.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Install PolyCN in seconds, pair it with your favorite AI coding agent,
          and switch styles whenever your product evolves.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-12 items-center gap-2.5 rounded-full border border-border bg-background/90 px-5 font-mono text-xs text-foreground shadow-xs transition-colors hover:bg-muted"
          >
            <Terminal className="size-3.5 text-primary" />
            <span>{cmd}</span>
            {copied ? (
              <Check className="size-3.5 text-emerald-500" />
            ) : (
              <Copy className="size-3.5 text-muted-foreground" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate("/examples")}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            <span>Explore Examples</span>
            <ArrowRight className="size-4" />
          </button>
        </div>
      </Card.Card>
    </section>
  )
}
