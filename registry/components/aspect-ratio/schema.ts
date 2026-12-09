import type { ComponentSchema } from "../../types"

export const aspectRatioSchema: ComponentSchema = {
  name: "aspect-ratio",
  title: "Aspect Ratio",
  description:
    "Displays content within a desired responsive aspect ratio container.",
  targetPath: "ui/aspect-ratio.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: ["root"],
}
