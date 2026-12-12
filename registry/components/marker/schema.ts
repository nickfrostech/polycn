import type { ComponentSchema } from "../../types"

export const markerSchema: ComponentSchema = {
  name: "marker",
  title: "Marker",
  description:
    "Inline citation and source reference marker badge for AI-generated answers.",
  targetPath: "ui/marker.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: ["root", "group"],
}
