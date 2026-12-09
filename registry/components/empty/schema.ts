import type { ComponentSchema } from "../../types"

export const emptySchema: ComponentSchema = {
  name: "empty",
  title: "Empty",
  description:
    "Displays an empty state placeholder with optional media (icons or @esvigy/react illustrations), title, description, and actions.",
  targetPath: "ui/empty.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: ["root", "header", "media", "title", "description", "content"],
}
