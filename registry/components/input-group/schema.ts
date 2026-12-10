import type { ComponentSchema } from "../../types"

export const inputGroupSchema: ComponentSchema = {
  name: "input-group",
  title: "Input Group",
  description:
    "Groups an input or textarea with inline or block addons, icons, text, and action buttons.",
  targetPath: "ui/input-group.tsx",
  dependencies: ["class-variance-authority"],
  registryDependencies: ["button", "input", "textarea"],
  requiredSlots: ["root", "addon", "button", "text", "input", "textarea"],
}
