import type { ComponentSchema } from "../../types"

export const menubarSchema: ComponentSchema = {
  name: "menubar",
  title: "Menubar",
  description:
    "A visually persistent desktop-style menu bar with dropdowns, submenus, checkboxes, and radio items, built on Base UI.",
  targetPath: "ui/menubar.tsx",
  dependencies: ["@base-ui/react", "lucide-react"],
  registryDependencies: ["dropdown-menu"],
  requiredSlots: [
    "root",
    "trigger",
    "content",
    "item",
    "checkboxItem",
    "radioItem",
    "label",
    "separator",
    "shortcut",
    "subTrigger",
    "subContent",
  ],
}
