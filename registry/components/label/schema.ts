import type { ComponentSchema } from "../../types"

export const labelSchema: ComponentSchema = {
  name: "label",
  title: "Label",
  description: "Renders an accessible label associated with controls.",
  targetPath: "ui/label.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: ["root"],
}
