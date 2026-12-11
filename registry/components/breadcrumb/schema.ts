import type { ComponentSchema } from "../../types"

export const breadcrumbSchema: ComponentSchema = {
  name: "breadcrumb",
  title: "Breadcrumb",
  description:
    "Displays the path to the current resource using a hierarchy of links.",
  targetPath: "ui/breadcrumb.tsx",
  dependencies: ["@base-ui/react", "lucide-react"],
  registryDependencies: [],
  requiredSlots: ["root", "list", "item", "link", "page", "separator", "ellipsis"],
}
