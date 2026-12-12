import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderMessageTemplate(recipe: SlotRecipe): string {
  const { root, avatar, content, actions, timestamp } = recipe.slots

  return `import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const messageVariants = cva(${quoteString(root)}, {
  variants: {
    role: {
      user: "flex-row-reverse",
      assistant: "flex-row",
      system: "justify-center",
    },
  },
  defaultVariants: {
    role: "assistant",
  },
})

function Message({
  className,
  role = "assistant",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof messageVariants>) {
  return (
    <div
      data-slot="message"
      data-role={role}
      className={cn(messageVariants({ role }), className)}
      {...props}
    />
  )
}

function MessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-avatar"
      className={cn(${quoteString(avatar)}, className)}
      {...props}
    />
  )
}

function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-content"
      className={cn(${quoteString(content)}, className)}
      {...props}
    />
  )
}

function MessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-actions"
      className={cn(${quoteString(actions)}, className)}
      {...props}
    />
  )
}

function MessageTimestamp({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="message-timestamp"
      className={cn(${quoteString(timestamp)}, className)}
      {...props}
    />
  )
}

export {
  Message,
  MessageAvatar,
  MessageContent,
  MessageActions,
  MessageTimestamp,
  messageVariants,
}
`
}
