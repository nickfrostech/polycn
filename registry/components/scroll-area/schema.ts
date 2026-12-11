import type { ComponentSchema } from "../../types"

export const scrollAreaSchema: ComponentSchema = {
  name: "scroll-area",
  title: "Scroll Area",
  description:
    "Augments native scroll functionality for custom, cross-browser styling, built on Base UI.",
  targetPath: "ui/scroll-area.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["root", "viewport", "scrollbar", "thumb"],
}
