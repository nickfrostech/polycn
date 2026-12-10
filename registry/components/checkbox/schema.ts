import type { ComponentSchema } from "../../types"

export const checkboxSchema: ComponentSchema = {
  name: "checkbox",
  title: "Checkbox",
  description:
    "A control that allows the user to toggle between checked and not checked, built on Base UI.",
  targetPath: "ui/checkbox.tsx",
  dependencies: ["@base-ui/react", "lucide-react"],
  registryDependencies: [],
  requiredSlots: ["root", "indicator"],
}
