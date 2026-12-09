import type { ComponentSchema } from "../../types"

export const alertSchema: ComponentSchema = {
  name: "alert",
  title: "Alert",
  description: "Displays a callout for user attention.",
  targetPath: "ui/alert.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: ["root", "default", "destructive", "title", "description"],
}
