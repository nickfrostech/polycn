import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderSwitchTemplate(recipe: SlotRecipe): string {
  const { root, thumb } = recipe.slots

  return `import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        ${quoteString(root)},
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(${quoteString(thumb)})}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
`
}
