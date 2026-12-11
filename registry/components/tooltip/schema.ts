import type { ComponentSchema } from "../../types"

export const tooltipSchema: ComponentSchema = {
  name: "tooltip",
  title: "Tooltip",
  description:
    "A popup that displays information related to an element when focused or hovered, built on Base UI.",
  targetPath: "ui/tooltip.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["content", "arrow"],
}
