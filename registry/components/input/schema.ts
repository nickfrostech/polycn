import type { ComponentSchema } from "../../types"

export const inputSchema: ComponentSchema = {
  name: "input",
  title: "Input",
  description: "Displays a form input field, built on Base UI.",
  targetPath: "ui/input.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["root"],
}
