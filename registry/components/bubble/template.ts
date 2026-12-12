import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderBubbleTemplate(recipe: SlotRecipe): string {
  const { base, user, assistant, system } = recipe.slots

  return `import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const bubbleVariants = cva(${quoteString(base)}, {
  variants: {
    role: {
      user: ${quoteString(user)},
      assistant: ${quoteString(assistant)},
      system: ${quoteString(system)},
    },
    status: {
      default: "",
      streaming: "animate-pulse",
      error: "border-destructive text-destructive",
    },
  },
  defaultVariants: {
    role: "assistant",
    status: "default",
  },
})

function Bubble({
  className,
  role = "assistant",
  status = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof bubbleVariants>) {
  return (
    <div
      data-slot="bubble"
      data-role={role}
      data-status={status}
      className={cn(bubbleVariants({ role, status }), className)}
      {...props}
    />
  )
}

export { Bubble, bubbleVariants }
`
}
