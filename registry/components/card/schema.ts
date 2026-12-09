import type { ComponentSchema } from "../../types"

export const cardSchema: ComponentSchema = {
  name: "card",
  title: "Card",
  description: "Displays a card with header, action, content, and footer.",
  targetPath: "ui/card.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: ["root", "header", "title", "description", "content", "footer"],
}
