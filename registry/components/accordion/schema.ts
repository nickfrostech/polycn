import type { ComponentSchema } from "../../types"

export const accordionSchema: ComponentSchema = {
  name: "accordion",
  title: "Accordion",
  description:
    "A vertically stacked set of interactive headings that each reveal a section of content, built on Base UI.",
  targetPath: "ui/accordion.tsx",
  dependencies: ["@base-ui/react", "lucide-react"],
  registryDependencies: [],
  requiredSlots: ["root", "item", "trigger", "content", "contentInner"],
}
