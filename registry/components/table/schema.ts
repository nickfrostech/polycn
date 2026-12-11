import type { ComponentSchema } from "../../types"

export const tableSchema: ComponentSchema = {
  name: "table",
  title: "Table",
  description:
    "Responsive semantic HTML table primitives with styled header, body, footer, rows, cells, and caption.",
  targetPath: "ui/table.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: [
    "container",
    "table",
    "header",
    "body",
    "footer",
    "row",
    "head",
    "cell",
    "caption",
  ],
}
