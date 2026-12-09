import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderDirectionTemplate(recipe: SlotRecipe): string {
  const { root } = recipe.slots

  return `"use client"

import * as React from "react"
import {
  DirectionProvider as BaseDirectionProvider,
  useDirection,
} from "@base-ui/react/direction-provider"

import { cn } from "@/lib/utils"

function DirectionProvider({
  direction = "ltr",
  children,
}: React.ComponentProps<typeof BaseDirectionProvider>) {
  return (
    <BaseDirectionProvider direction={direction}>
      {children}
    </BaseDirectionProvider>
  )
}

function DirectionContainer({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const direction = useDirection()
  return (
    <div
      dir={direction}
      data-slot="direction"
      data-direction={direction}
      className={cn(${quoteString(root)}, className)}
      {...props}
    />
  )
}

export { DirectionContainer, DirectionProvider, useDirection }
`
}
