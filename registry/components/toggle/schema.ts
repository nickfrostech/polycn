import type { ComponentSchema } from "../../types"

export const toggleSchema: ComponentSchema = {
  name: "toggle",
  title: "Toggle",
  description:
    "A two-state button that can be either on or off, built on Base UI.",
  targetPath: "ui/toggle.tsx",
  dependencies: ["@base-ui/react", "class-variance-authority"],
  registryDependencies: [],
  requiredVariants: {
    variant: ["default", "outline"],
    size: ["default", "sm", "lg"],
  },
}
