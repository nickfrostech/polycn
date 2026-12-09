import type { ComponentSchema } from "../../types"

export const progressSchema: ComponentSchema = {
  name: "progress",
  title: "Progress",
  description:
    "Displays an indicator showing the completion progress of a task, built on Base UI.",
  targetPath: "ui/progress.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["root", "track", "indicator", "label", "value"],
}
