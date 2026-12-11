import type { ComponentSchema } from "../../types"

export const dropdownMenuSchema: ComponentSchema = {
  name: "dropdown-menu",
  title: "Dropdown Menu",
  description:
    "Displays a menu to the user—such as a set of actions or functions—triggered by a button, built on Base UI.",
  targetPath: "ui/dropdown-menu.tsx",
  dependencies: ["@base-ui/react", "lucide-react"],
  registryDependencies: [],
  requiredSlots: [
    "content",
    "label",
    "item",
    "subTrigger",
    "checkboxItem",
    "separator",
    "shortcut",
  ],
}
