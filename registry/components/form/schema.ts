import type { ComponentSchema } from "../../types"

export const formSchema: ComponentSchema = {
  name: "form",
  title: "Form",
  description:
    "Accessible react-hook-form wrapper primitives with connected labels, descriptions, and validation messages.",
  targetPath: "ui/form.tsx",
  dependencies: ["react-hook-form"],
  registryDependencies: ["label"],
  requiredSlots: ["item", "label", "description", "message"],
}
