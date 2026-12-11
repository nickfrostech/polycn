import type { ComponentSchema } from "../../types"

export const hoverCardSchema: ComponentSchema = {
  name: "hover-card",
  title: "Hover Card",
  description:
    "For sighted users to preview content available behind a link, built on Base UI.",
  targetPath: "ui/hover-card.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["content"],
}
