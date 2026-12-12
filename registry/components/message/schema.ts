import type { ComponentSchema } from "../../types"

export const messageSchema: ComponentSchema = {
  name: "message",
  title: "Message",
  description:
    "Composable chat message container supporting user, assistant, and system roles with avatar, content, and actions.",
  targetPath: "ui/message.tsx",
  dependencies: ["class-variance-authority"],
  registryDependencies: [],
  requiredSlots: ["root", "avatar", "content", "actions", "timestamp"],
}
