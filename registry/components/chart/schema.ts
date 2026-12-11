import type { ComponentSchema } from "../../types"

export const chartSchema: ComponentSchema = {
  name: "chart",
  title: "Chart",
  description:
    "Themed Recharts container, tooltip, and legend primitives with CSS variable color mapping.",
  targetPath: "ui/chart.tsx",
  dependencies: ["recharts"],
  registryDependencies: [],
  requiredSlots: ["container", "tooltip", "legend"],
}
