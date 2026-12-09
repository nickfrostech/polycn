import type { ComponentSchema } from "../../types"

export const itemSchema: ComponentSchema = {
  name: "item",
  title: "Item",
  description:
    "Flexible list item primitive with media, title, description, header, footer, and trailing action slots.",
  targetPath: "ui/item.tsx",
  dependencies: ["@base-ui/react", "class-variance-authority"],
  registryDependencies: ["separator"],
  requiredSlots: [
    "group",
    "separator",
    "itemBase",
    "variantDefault",
    "variantOutline",
    "variantMuted",
    "mediaBase",
    "mediaIcon",
    "mediaImage",
    "content",
    "title",
    "description",
    "actions",
    "header",
    "footer",
  ],
}
