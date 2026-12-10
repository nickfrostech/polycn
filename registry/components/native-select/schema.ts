import type { ComponentSchema } from "../../types"

export const nativeSelectSchema: ComponentSchema = {
  name: "native-select",
  title: "Native Select",
  description:
    "A styled wrapper around the native HTML select element with consistent focus, invalid, and disabled states.",
  targetPath: "ui/native-select.tsx",
  dependencies: ["lucide-react"],
  registryDependencies: [],
  requiredSlots: ["wrapper", "select", "icon", "option", "optgroup"],
}
