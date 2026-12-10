import type { ComponentSchema } from "../../types"

export const fieldSchema: ComponentSchema = {
  name: "field",
  title: "Field",
  description:
    "Composable form field primitives for labels, descriptions, validation errors, legends, and responsive layouts.",
  targetPath: "ui/field.tsx",
  dependencies: ["class-variance-authority"],
  registryDependencies: ["label", "separator"],
  requiredSlots: [
    "set",
    "legend",
    "group",
    "field",
    "content",
    "label",
    "title",
    "description",
    "separator",
    "separatorContent",
    "error",
  ],
}
