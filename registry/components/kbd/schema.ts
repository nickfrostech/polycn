import type { ComponentSchema } from "../../types"

export const kbdSchema: ComponentSchema = {
  name: "kbd",
  title: "Kbd",
  description: "Used to display textual user input from keyboard.",
  targetPath: "ui/kbd.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: ["root"],
}
