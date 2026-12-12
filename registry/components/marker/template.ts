import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderMarkerTemplate(recipe: SlotRecipe): string {
  const { root, group } = recipe.slots

  return `import * as React from "react"

import { cn } from "@/lib/utils"

function Marker({
  className,
  href,
  ...props
}: React.ComponentProps<"button"> & { href?: string }) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        data-slot="marker"
        className={cn(${quoteString(root)}, className)}
      >
        {props.children}
      </a>
    )
  }

  return (
    <button
      type="button"
      data-slot="marker"
      className={cn(${quoteString(root)}, className)}
      {...props}
    />
  )
}

function MarkerGroup({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-group"
      className={cn(${quoteString(group)}, className)}
      {...props}
    />
  )
}

export { Marker, MarkerGroup }
`
}
