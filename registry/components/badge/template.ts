import type { VariantRecipe } from "../../types"
import {
  formatDefaultVariants,
  formatVariantsObject,
  quoteString,
} from "../format"

export function renderBadgeTemplate(recipe: VariantRecipe): string {
  return `import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  ${quoteString(recipe.base)},
  {
    variants: {
${formatVariantsObject(recipe.variants)}
    },
    defaultVariants: {
${formatDefaultVariants(recipe.defaultVariants)}
    },
  }
)

export interface BadgeProps
  extends useRender.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: BadgeProps) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
`
}
