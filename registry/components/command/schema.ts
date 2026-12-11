import type { ComponentSchema } from "../../types"

export const commandSchema: ComponentSchema = {
  name: "command",
  title: "Command",
  description:
    "Fast, composable command palette and searchable menu powered by cmdk.",
  targetPath: "ui/command.tsx",
  dependencies: ["cmdk", "lucide-react"],
  registryDependencies: ["dialog", "input-group"],
  requiredSlots: [
    "root",
    "inputGroup",
    "input",
    "list",
    "empty",
    "group",
    "separator",
    "item",
    "shortcut",
  ],
}
