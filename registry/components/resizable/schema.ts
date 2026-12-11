import type { ComponentSchema } from "../../types"

export const resizableSchema: ComponentSchema = {
  name: "resizable",
  title: "Resizable",
  description:
    "Accessible resizable panel groups and split-pane handles powered by react-resizable-panels.",
  targetPath: "ui/resizable.tsx",
  dependencies: ["react-resizable-panels"],
  registryDependencies: [],
  requiredSlots: ["group", "handle", "handleGrip"],
}
