import type { ComponentSchema } from "../../types"

export const collapsibleSchema: ComponentSchema = {
  name: "collapsible",
  title: "Collapsible",
  description:
    "An interactive component which expands/collapses a panel, built on Base UI.",
  targetPath: "ui/collapsible.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["root", "trigger", "content"],
}
