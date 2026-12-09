import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderSpinnerTemplate(recipe: SlotRecipe): string {
  if (recipe.style === "brutal") {
    return `import * as React from "react"

import { cn } from "@/lib/utils"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      role="status"
      aria-label="Loading"
      data-slot="spinner"
      className={cn(
        ${quoteString(recipe.slots.root)},
        className
      )}
      {...props}
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="3"
      />
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="24 48"
        strokeLinecap="square"
        className="animate-[poly-brutal-square_1s_linear_infinite]"
      />
    </svg>
  )
}

export { Spinner }
`
  }

  if (recipe.style === "vanguard") {
    return `import * as React from "react"

import { cn } from "@/lib/utils"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      role="status"
      aria-label="Loading"
      data-slot="spinner"
      className={cn(
        ${quoteString(recipe.slots.root)},
        className
      )}
      {...props}
    >
      <polygon
        points="2,2 17,2 22,7 22,22 7,22 2,17"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
      <polygon
        points="2,2 17,2 22,7 22,22 7,22 2,17"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="18 56"
        strokeLinecap="square"
        className="animate-[poly-vanguard-trace_1s_ease-in-out_infinite]"
      />
    </svg>
  )
}

export { Spinner }
`
  }

  if (recipe.style === "crystal") {
    return `import * as React from "react"

import { cn } from "@/lib/utils"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      role="status"
      aria-label="Loading"
      data-slot="spinner"
      className={cn(
        ${quoteString(recipe.slots.root)},
        className
      )}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2.25"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
    </svg>
  )
}

export { Spinner }
`
  }

  return `import * as React from "react"
import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      data-slot="spinner"
      className={cn(
        ${quoteString(recipe.slots.root)},
        className
      )}
      {...props}
    />
  )
}

export { Spinner }
`
}
