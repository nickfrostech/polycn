import type { ComponentSchema } from "../../types"

export const directionSchema: ComponentSchema = {
  name: "direction",
  title: "Direction",
  description:
    "RTL and LTR text direction provider and hook powered by Base UI DirectionProvider.",
  targetPath: "ui/direction.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["root"],
}
