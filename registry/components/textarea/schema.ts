import type { ComponentSchema } from "../../types"

export const textareaSchema: ComponentSchema = {
  name: "textarea",
  title: "Textarea",
  description: "Displays a form textarea or a component that looks like a textarea.",
  targetPath: "ui/textarea.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: ["root"],
}
