import type { VariantRecipe } from "../../types"
import {
  formatDefaultVariants,
  formatVariantsObject,
  quoteString,
} from "../format"

export function renderToggleTemplate(recipe: VariantRecipe): string {
  return `import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const toggleVariants = cva(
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

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
`
}
