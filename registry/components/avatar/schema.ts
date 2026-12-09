import type { ComponentSchema } from "../../types"

export const avatarSchema: ComponentSchema = {
  name: "avatar",
  title: "Avatar",
  description: "An image element with a fallback for representing the user, built on Base UI.",
  targetPath: "ui/avatar.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: [],
  requiredSlots: ["root", "image", "fallback"],
}
