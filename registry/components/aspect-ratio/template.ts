import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderAspectRatioTemplate(recipe: SlotRecipe): string {
  const { root } = recipe.slots

  return `import * as React from "react"

import { cn } from "@/lib/utils"

function AspectRatio({
  ratio,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & { ratio: number }) {
  return (
    <div
      data-slot="aspect-ratio"
      style={
        {
          "--ratio": ratio,
          ...style,
        } as React.CSSProperties
      }
      className={cn(${quoteString(root)}, className)}
      {...props}
    />
  )
}

export { AspectRatio }
`
}
