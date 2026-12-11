import type { ComponentSchema } from "../../types"

export const drawerSchema: ComponentSchema = {
  name: "drawer",
  title: "Drawer",
  description:
    "A swipeable drawer component for React, built on Base UI.",
  targetPath: "ui/drawer.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: [
    "overlay",
    "handle",
    "popup",
    "header",
    "footer",
    "title",
    "description",
  ],
}
