import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderSkeletonTemplate(recipe: SlotRecipe): string {
  return `import * as React from "react"

import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        ${quoteString(recipe.slots.root)},
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
`
}
