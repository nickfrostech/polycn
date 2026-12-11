import type { ComponentSchema } from "../../types"

export const navigationMenuSchema: ComponentSchema = {
  name: "navigation-menu",
  title: "Navigation Menu",
  description:
    "A collection of links and expandable panels for navigating websites, built on Base UI.",
  targetPath: "ui/navigation-menu.tsx",
  dependencies: ["@base-ui/react", "class-variance-authority", "lucide-react"],
  registryDependencies: [],
  requiredSlots: [
    "root",
    "list",
    "trigger",
    "content",
    "popup",
    "link",
    "indicator",
  ],
}
