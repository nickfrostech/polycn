import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderAttachmentTemplate(recipe: SlotRecipe): string {
  const { list, root, preview, info, name, meta, remove } = recipe.slots

  return `import * as React from "react"
import { FileIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function AttachmentList({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-list"
      className={cn(${quoteString(list)}, className)}
      {...props}
    />
  )
}

function Attachment({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment"
      className={cn(${quoteString(root)}, className)}
      {...props}
    />
  )
}

function AttachmentPreview({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-preview"
      className={cn(${quoteString(preview)}, className)}
      {...props}
    >
      {children ?? <FileIcon className="size-3.5" />}
    </div>
  )
}

function AttachmentInfo({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-info"
      className={cn(${quoteString(info)}, className)}
      {...props}
    />
  )
}

function AttachmentName({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-name"
      className={cn(${quoteString(name)}, className)}
      {...props}
    />
  )
}

function AttachmentMeta({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-meta"
      className={cn(${quoteString(meta)}, className)}
      {...props}
    />
  )
}

function AttachmentRemove({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label="Remove attachment"
      data-slot="attachment-remove"
      className={cn(${quoteString(remove)}, className)}
      {...props}
    >
      <XIcon className="size-3.5" />
    </button>
  )
}

export {
  Attachment,
  AttachmentList,
  AttachmentPreview,
  AttachmentInfo,
  AttachmentName,
  AttachmentMeta,
  AttachmentRemove,
}
`
}
