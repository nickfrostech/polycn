import type { ComponentSchema } from "../../types"

export const switchSchema: ComponentSchema = {
  name: "switch",
  title: "Switch",
  description:
    "A control that allows the user to toggle between checked and not checked, built on Base UI.",
  targetPath: "ui/switch.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["root", "thumb"],
}
