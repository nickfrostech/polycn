import type { ComponentSchema } from "../../types"

export const toggleGroupSchema: ComponentSchema = {
  name: "toggle-group",
  title: "Toggle Group",
  description:
    "A set of two-state buttons that can be toggled on or off, built on Base UI.",
  targetPath: "ui/toggle-group.tsx",
  dependencies: ["@base-ui/react", "class-variance-authority"],
  registryDependencies: ["toggle"],
  requiredSlots: ["root", "item"],
}
