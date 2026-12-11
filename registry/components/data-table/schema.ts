import type { ComponentSchema } from "../../types"

export const dataTableSchema: ComponentSchema = {
  name: "data-table",
  title: "Data Table",
  description:
    "Sortable, filterable, paginated data table built on @tanstack/react-table and PolyCN Table primitives.",
  targetPath: "ui/data-table.tsx",
  dependencies: ["@tanstack/react-table@^8", "lucide-react"],
  registryDependencies: ["button", "input", "table"],
  requiredSlots: ["root", "toolbar", "tableWrapper", "footer"],
}
