import type { ComponentSchema } from "../../types"

export const buttonGroupSchema: ComponentSchema = {
  name: "button-group",
  title: "Button Group",
  description:
    "Groups related buttons, inputs, and static text addons horizontally or vertically with seamless edges.",
  targetPath: "ui/button-group.tsx",
  dependencies: ["@base-ui/react", "class-variance-authority"],
  registryDependencies: ["separator"],
  requiredSlots: ["root", "horizontal", "vertical", "text", "separator"],
}
