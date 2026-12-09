import type { ComponentSchema } from "../../types"

export const skeletonSchema: ComponentSchema = {
  name: "skeleton",
  title: "Skeleton",
  description: "Use to show a placeholder while content is loading.",
  targetPath: "ui/skeleton.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: ["root"],
}
