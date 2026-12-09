/** @format */

import type { VariantRecipe } from "../../types";
import {
	formatDefaultVariants,
	formatVariantsObject,
	quoteString,
} from "../format";

export function renderButtonTemplate(recipe: VariantRecipe): string {
	return `import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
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

export interface ButtonProps
  extends ButtonPrimitive.Props,
    VariantProps<typeof buttonVariants> {}

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
`;
}
