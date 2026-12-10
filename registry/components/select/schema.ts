import type { ComponentSchema } from "../../types"

export const selectSchema: ComponentSchema = {
  name: "select",
  title: "Select",
  description:
    "Displays a list of options for the user to pick from—triggered by a button, built on Base UI.",
  targetPath: "ui/select.tsx",
  dependencies: ["@base-ui/react", "lucide-react"],
  registryDependencies: [],
  requiredSlots: [
    "trigger",
    "content",
    "label",
    "item",
    "separator",
    "scrollButton",
  ],
}
