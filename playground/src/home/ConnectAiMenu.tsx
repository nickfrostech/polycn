import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Check, ChevronDown, Copy } from "lucide-react"

import type { StyleId } from "../sections/types"
import type { StyleKit } from "../website/kits"

function buildAiPrompt(style: StyleId, toolName?: string): string {
  const intro = toolName ? `[${toolName} — PolyCN Setup]\n` : ""
  return `${intro}Use PolyCN (Base UI + Tailwind CSS v4) for all UI components in this project with the "${style}" design style.

1. Initialize PolyCN:
   pnpm dlx polycn init --style ${style}

2. Install components on demand (68 shadcn/ui compatible components):
   pnpm dlx polycn add button card input dialog table

3. Switch the entire app's aesthetic at any time without changing imports:
   pnpm dlx polycn switch <default|frosted|crystal|brutal|vanguard>

4. For empty states, 404s, and animated UI illustrations, use Esvigy (@esvigy/react):
   pnpm add @esvigy/react
   Pass color="var(--primary)" and secondaryColor="var(--muted)" so illustrations adapt to PolyCN themes automatically.

Follow Base UI prop conventions (render prop instead of asChild) and keep all styling consistent with the "${style}" design tokens.`
}

const AI_TOOLS = [
  {
    id: "claude",
    name: "Claude Code",
    action: "copy" as const,
    color: "text-orange-500",
    glyph: "✳",
  },
  {
    id: "codex",
    name: "Codex",
    action: "copy" as const,
    color: "text-indigo-500",
    glyph: ">_",
  },
  {
    id: "cursor",
    name: "Cursor",
    action: "link" as const,
    color: "text-foreground",
    glyph: "◈",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    action: "copy" as const,
    color: "text-sky-500",
    glyph: "▲",
  },
  {
    id: "vscode",
    name: "VS Code",
    action: "link" as const,
    color: "text-blue-500",
    glyph: "⌘",
  },
]

export function ConnectAiMenu({
  style,
  kit,
}: {
  style: StyleId
  kit: StyleKit | null
}) {
  const [open, setOpen] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  const copyFor = async (id: string, toolName?: string) => {
    try {
      await navigator.clipboard.writeText(buildAiPrompt(style, toolName))
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

  const triggerContent = (
    <>
      <span className="flex -space-x-1.5">
        <span className="flex size-5 items-center justify-center rounded-full border border-border bg-background text-[10px] font-bold text-foreground">
          ◈
        </span>
        <span className="flex size-5 items-center justify-center rounded-full border border-border bg-background text-[10px] font-bold text-orange-500">
          ✳
        </span>
        <span className="flex size-5 items-center justify-center rounded-full border border-border bg-background text-[9px] font-bold text-indigo-500">
          &gt;_
        </span>
      </span>
      <span>Connect PolyCN</span>
      <ChevronDown
        className={`size-4 text-muted-foreground transition-transform ${
          open ? "rotate-180" : ""
        }`}
      />
    </>
  )

  const menuContent = (
    <>
      <div className="space-y-0.5">
        {AI_TOOLS.map((tool) => {
          const isCopied = copiedId === tool.id
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => copyFor(tool.id, tool.name)}
              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-normal text-foreground transition-colors hover:bg-muted"
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`inline-flex size-5 items-center justify-center text-xs font-semibold ${tool.color}`}
                >
                  {tool.glyph}
                </span>
                <span>{tool.name}</span>
              </span>
              {isCopied ? (
                <Check className="size-4 text-emerald-500" />
              ) : tool.action === "link" ? (
                <ArrowUpRight className="size-4 text-muted-foreground" />
              ) : (
                <Copy className="size-4 text-muted-foreground" />
              )}
            </button>
          )
        })}
      </div>

      <div className="my-1.5 h-px bg-border" />

      <button
        type="button"
        onClick={() => copyFor("prompt")}
        className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-normal text-foreground transition-colors hover:bg-muted"
      >
        {copiedId === "prompt" ? (
          <Check className="size-4 text-emerald-500" />
        ) : (
          <Copy className="size-4 text-muted-foreground" />
        )}
        <span>
          {copiedId === "prompt" ? `Copied ${style} prompt!` : "Copy prompt"}
        </span>
      </button>
    </>
  )

  return (
    <div ref={menuRef} className="relative inline-block text-left">
      {kit ? (
        <kit.Button.Button
          variant="outline"
          size="lg"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="h-11 gap-2.5 px-4 pr-5"
        >
          {triggerContent}
        </kit.Button.Button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="inline-flex h-11 items-center gap-2.5 rounded-md border border-border bg-card px-4 pr-5 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-muted"
        >
          {triggerContent}
        </button>
      )}

      {open &&
        (kit ? (
          <kit.Card.Card className="absolute left-1/2 z-50 mt-2.5 w-60 -translate-x-1/2 p-1.5 shadow-xl sm:left-0 sm:translate-x-0">
            {menuContent}
          </kit.Card.Card>
        ) : (
          <div className="absolute left-1/2 z-50 mt-2.5 w-60 -translate-x-1/2 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl sm:left-0 sm:translate-x-0">
            {menuContent}
          </div>
        ))}
    </div>
  )
}
