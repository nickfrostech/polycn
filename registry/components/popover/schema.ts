import type { ComponentSchema } from "../../types"

export const popoverSchema: ComponentSchema = {
  name: "popover",
  title: "Popover",
  description:
    "Displays rich content in a portal, triggered by a button, built on Base UI.",
  targetPath: "ui/popover.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["content", "header", "title", "description"],
}
