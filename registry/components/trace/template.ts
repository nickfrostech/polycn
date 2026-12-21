import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderTraceTemplate(recipe: SlotRecipe): string {
  const { root, item, trigger, indicator, title, duration, content } =
    recipe.slots

  return `"use client"

import * as React from "react"
import {
  CheckCircle2Icon,
  ChevronRightIcon,
  CircleDotIcon,
  XCircleIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Spinner } from "./spinner"

type TraceStatus = "pending" | "running" | "success" | "error"

function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="trace"
      className={cn(${quoteString(root)}, className)}
      {...props}
    />
  )
}

function TraceItem({
  className,
  status = "success",
  defaultOpen = false,
  title: titleText,
  duration: durationText,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  status?: TraceStatus
  defaultOpen?: boolean
  title: React.ReactNode
  duration?: string
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  const hasContent = Boolean(children)

  const icon =
    status === "running" ? (
      <Spinner className="size-3.5 text-primary" />
    ) : status === "error" ? (
      <XCircleIcon className="size-3.5 text-destructive" />
    ) : status === "pending" ? (
      <CircleDotIcon className="size-3.5 text-muted-foreground" />
    ) : (
      <CheckCircle2Icon className="size-3.5 text-primary" />
    )

  return (
    <div
      data-slot="trace-item"
      data-status={status}
      data-open={open}
      className={cn(${quoteString(item)}, className)}
      {...props}
    >
      <button
        type="button"
        disabled={!hasContent}
        onClick={() => hasContent && setOpen((o) => !o)}
        data-slot="trace-trigger"
        className={${quoteString(trigger)}}
      >
        <span data-slot="trace-indicator" className={${quoteString(indicator)}}>
          {icon}
        </span>
        <span data-slot="trace-title" className={${quoteString(title)}}>
          {titleText}
        </span>
        {durationText && (
          <span data-slot="trace-duration" className={${quoteString(duration)}}>
            {durationText}
          </span>
        )}
        {hasContent && (
          <ChevronRightIcon
            className={cn(
              "size-3.5 shrink-0 text-muted-foreground transition-transform",
              open && "rotate-90"
            )}
          />
        )}
      </button>
      {hasContent && open && (
        <div data-slot="trace-content" className={${quoteString(content)}}>
          {children}
        </div>
      )}
    </div>
  )
}

export { Trace, TraceItem, type TraceStatus }
`
}
