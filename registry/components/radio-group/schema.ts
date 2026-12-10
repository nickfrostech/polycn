import type { ComponentSchema } from "../../types"

export const radioGroupSchema: ComponentSchema = {
  name: "radio-group",
  title: "Radio Group",
  description:
    "A set of checkable buttons where no more than one can be checked at a time, built on Base UI.",
  targetPath: "ui/radio-group.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["root", "item", "indicator", "dot"],
}
