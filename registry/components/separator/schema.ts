import type { ComponentSchema } from "../../types"

export const separatorSchema: ComponentSchema = {
  name: "separator",
  title: "Separator",
  description: "Visually or semantically separates content, built on Base UI.",
  targetPath: "ui/separator.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["root"],
}
