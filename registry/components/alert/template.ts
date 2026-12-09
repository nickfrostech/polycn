import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderAlertTemplate(recipe: SlotRecipe): string {
  const { root, default: defaultVariant, destructive, title, description } =
    recipe.slots
  const action = recipe.slots.action ?? "absolute top-2.5 right-3"

  return `import * as React from "react"

import { cn } from "@/lib/utils"

export interface AlertProps extends React.ComponentProps<"div"> {
  variant?: "default" | "destructive"
}

function Alert({
  className,
  variant = "default",
  ...props
}: AlertProps) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(
        ${quoteString(root)},
        variant === "destructive"
          ? ${quoteString(destructive)}
          : ${quoteString(defaultVariant)},
        className
      )}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        ${quoteString(title)},
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        ${quoteString(description)},
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        ${quoteString(action)},
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
`
}
