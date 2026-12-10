import type { ComponentSchema } from "../../types"

export const comboboxSchema: ComponentSchema = {
  name: "combobox",
  title: "Combobox",
  description:
    "Searchable autocomplete select and multi-value chips input, built on Base UI Combobox.",
  targetPath: "ui/combobox.tsx",
  dependencies: ["@base-ui/react", "lucide-react"],
  registryDependencies: ["button", "input-group"],
  requiredSlots: [
    "content",
    "list",
    "item",
    "label",
    "empty",
    "separator",
    "chips",
    "chip",
  ],
}
