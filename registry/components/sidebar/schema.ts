import type { ComponentSchema } from "../../types"

export const sidebarSchema: ComponentSchema = {
  name: "sidebar",
  title: "Sidebar",
  description:
    "Composable, collapsible application sidebar layout with mobile sheet drawer, keyboard shortcut, and icon mode.",
  targetPath: "ui/sidebar.tsx",
  dependencies: ["@base-ui/react", "class-variance-authority", "lucide-react"],
  registryDependencies: [
    "button",
    "input",
    "separator",
    "sheet",
    "skeleton",
    "tooltip",
  ],
  requiredSlots: [
    "wrapper",
    "staticSidebar",
    "inner",
    "inset",
    "groupLabel",
    "menuButton",
    "menuButtonOutline",
    "menuSub",
    "menuSubButton",
    "menuBadge",
    "separator",
  ],
}
