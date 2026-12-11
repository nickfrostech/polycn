import type { ComponentSchema } from "../../types"

export const paginationSchema: ComponentSchema = {
  name: "pagination",
  title: "Pagination",
  description:
    "Pagination controls with page links, previous/next navigation, and ellipsis indicators.",
  targetPath: "ui/pagination.tsx",
  dependencies: ["lucide-react"],
  registryDependencies: ["button"],
  requiredSlots: ["root", "content", "link", "previous", "next", "ellipsis"],
}
