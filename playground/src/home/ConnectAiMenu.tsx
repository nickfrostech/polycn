import { useEffect, useRef, useState } from "react"
import { Check, ChevronDown, Copy } from "lucide-react"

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

function ClaudeLogo({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <g stroke="#D97757" strokeWidth="2.1" strokeLinecap="round">
        <line x1="12" y1="2.5" x2="12" y2="21.5" />
        <line x1="2.5" y1="12" x2="21.5" y2="12" />
        <line x1="5.3" y1="5.3" x2="18.7" y2="18.7" />
        <line x1="18.7" y1="5.3" x2="5.3" y2="18.7" />
        <line x1="8.4" y1="3.3" x2="15.6" y2="20.7" />
        <line x1="20.7" y1="8.4" x2="3.3" y2="15.6" />
      </g>
    </svg>
  )
}

function CodexLogo({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5C13.7 2.5 15.2 3.3 16.1 4.6C17.6 4.4 19.2 5.1 20 6.5C20.9 7.9 20.8 9.6 20 11C21.2 12.1 21.6 13.8 20.9 15.4C20.2 17 18.7 18 17 18.1C16.2 19.5 14.8 20.5 13.1 20.7C11.5 20.9 9.9 20.2 8.9 19C7.3 19.2 5.7 18.5 4.8 17.1C3.9 15.7 4 14 4.8 12.6C3.6 11.5 3.2 9.8 3.9 8.2C4.6 6.6 6.1 5.6 7.8 5.5C8.6 3.7 10.2 2.5 12 2.5Z"
        fill="#4F6EF7"
      />
      <path
        d="M8.5 9.2L11.2 11.8L8.5 14.4M12.5 14.4H15.5"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CursorLogo({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2L21 7.2V16.8L12 22L3 16.8V7.2L12 2Z"
        fill="currentColor"
      />
      <path d="M12 2L21 7.2L12 12.2L3 7.2L12 2Z" fill="white" fillOpacity="0.3" />
      <path d="M12 12.2L21 7.2V16.8L12 22V12.2Z" fill="white" fillOpacity="0.14" />
      <path d="M7.5 8.5L16.5 11.8L12.6 13.4L11 17.3L7.5 8.5Z" fill="white" />
    </svg>
  )
}

function AntigravityLogo({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="agy-grad" x1="3" y1="20" x2="21" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34A853" />
          <stop offset="45%" stopColor="#4285F4" />
          <stop offset="80%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#FBBC05" />
        </linearGradient>
      </defs>
      <path
        d="M4.2 19.5C6.8 14.5 9.2 5 12 5C14.8 5 17.2 14.5 19.8 19.5C17.2 17.6 14.8 16.4 12 16.4C9.2 16.4 6.8 17.6 4.2 19.5Z"
        fill="url(#agy-grad)"
      />
    </svg>
  )
}

function VsCodeLogo({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M17.5 2.5L21.5 4.4V19.6L17.5 21.5L9.2 14.3L4.4 18L2.5 17V7L4.4 6L9.2 9.7L17.5 2.5ZM17.5 7.4L12.1 12L17.5 16.6V7.4Z"
        fill="#007ACC"
      />
    </svg>
  )
}

const AI_TOOLS = [
  { id: "claude", name: "Claude Code", Logo: ClaudeLogo },
  { id: "codex", name: "Codex", Logo: CodexLogo },
  { id: "cursor", name: "Cursor", Logo: CursorLogo },
  { id: "antigravity", name: "Antigravity", Logo: AntigravityLogo },
  { id: "vscode", name: "VS Code", Logo: VsCodeLogo },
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
        <span className="flex size-5 items-center justify-center rounded-full border border-border bg-background p-0.5 text-foreground">
          <CursorLogo className="size-3.5" />
        </span>
        <span className="flex size-5 items-center justify-center rounded-full border border-border bg-background p-0.5">
          <ClaudeLogo className="size-3.5" />
        </span>
        <span className="flex size-5 items-center justify-center rounded-full border border-border bg-background p-0.5">
          <CodexLogo className="size-3.5" />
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
        {AI_TOOLS.map(({ id, name, Logo }) => {
          const isCopied = copiedId === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => copyFor(id, name)}
              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-normal text-foreground transition-colors hover:bg-muted"
            >
              <span className="flex items-center gap-2.5">
                <Logo className="size-4 shrink-0" />
                <span>{name}</span>
              </span>
              {isCopied ? (
                <Check className="size-4 text-emerald-500" />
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
