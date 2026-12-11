import type { ComponentSchema } from "../../types"

export const tabsSchema: ComponentSchema = {
  name: "tabs",
  title: "Tabs",
  description:
    "A set of layered sections of content—known as tab panels—that are displayed one at a time, built on Base UI.",
  targetPath: "ui/tabs.tsx",
  dependencies: ["@base-ui/react", "class-variance-authority"],
  registryDependencies: [],
  requiredSlots: ["root", "listBase", "listDefault", "listLine", "trigger", "content"],
}
