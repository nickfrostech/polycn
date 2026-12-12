import type { ComponentSchema } from "../../types"

export const bubbleSchema: ComponentSchema = {
  name: "bubble",
  title: "Bubble",
  description:
    "Styled chat message bubble with user, assistant, and system variants plus streaming/error states.",
  targetPath: "ui/bubble.tsx",
  dependencies: ["class-variance-authority"],
  registryDependencies: [],
  requiredSlots: ["base", "user", "assistant", "system"],
}
