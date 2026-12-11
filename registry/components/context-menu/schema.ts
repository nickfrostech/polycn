import type { ComponentSchema } from "../../types"

export const contextMenuSchema: ComponentSchema = {
  name: "context-menu",
  title: "Context Menu",
  description:
    "Displays a menu to the user—such as a set of actions or functions—triggered by a right-click, built on Base UI.",
  targetPath: "ui/context-menu.tsx",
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
