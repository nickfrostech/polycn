import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderTextareaTemplate(recipe: SlotRecipe): string {
  return `import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        ${quoteString(recipe.slots.root)},
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
`
}
