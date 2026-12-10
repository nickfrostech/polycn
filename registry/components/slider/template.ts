import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderSliderTemplate(recipe: SlotRecipe): string {
  const { root, control, track, range, thumb } = recipe.slots

  return `import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: SliderPrimitive.Root.Props) {
  const _values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [value ?? defaultValue ?? min]

  return (
    <SliderPrimitive.Root
      className={cn(
        ${quoteString(root)},
        className
      )}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className={cn(${quoteString(control)})}>
        <SliderPrimitive.Track
          data-slot="slider-track"
          className={cn(${quoteString(track)})}
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className={cn(${quoteString(range)})}
          />
        </SliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className={cn(${quoteString(thumb)})}
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
`
}
