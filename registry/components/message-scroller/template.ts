import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderMessageScrollerTemplate(recipe: SlotRecipe): string {
  const { root, viewport, content, scrollButton } = recipe.slots

  return `"use client"

import * as React from "react"
import { ArrowDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "./button"

function MessageScroller({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const [atBottom, setAtBottom] = React.useState(true)

  const handleScroll = React.useCallback(() => {
    const el = viewportRef.current
    if (!el) return
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight
    setAtBottom(distance < 24)
  }, [])

  const scrollToBottom = React.useCallback(() => {
    const el = viewportRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
  }, [])

  React.useEffect(() => {
    if (atBottom && viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight
    }
  }, [children, atBottom])

  return (
    <div
      data-slot="message-scroller"
      className={cn(${quoteString(root)}, className)}
      {...props}
    >
      <div
        ref={viewportRef}
        onScroll={handleScroll}
        data-slot="message-scroller-viewport"
        className={${quoteString(viewport)}}
      >
        <div
          data-slot="message-scroller-content"
          className={${quoteString(content)}}
        >
          {children}
        </div>
      </div>
      {!atBottom && (
        <Button
          type="button"
          variant="outline"
          size="icon-xs"
          onClick={scrollToBottom}
          aria-label="Scroll to latest message"
          data-slot="message-scroller-button"
          className={${quoteString(scrollButton)}}
        >
          <ArrowDownIcon className="size-3.5" />
        </Button>
      )}
    </div>
  )
}

export { MessageScroller }
`
}
