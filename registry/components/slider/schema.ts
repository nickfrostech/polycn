import type { ComponentSchema } from "../../types"

export const sliderSchema: ComponentSchema = {
  name: "slider",
  title: "Slider",
  description:
    "An input where the user selects a value from within a given range, built on Base UI.",
  targetPath: "ui/slider.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["root", "control", "track", "range", "thumb"],
}
