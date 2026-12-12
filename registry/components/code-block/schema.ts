import type { ComponentSchema } from "../../types"

export const codeBlockSchema: ComponentSchema = {
  name: "code-block",
  title: "Code Block",
  description:
    "Code viewer with language header, copy-to-clipboard button, and optional line numbers.",
  targetPath: "ui/code-block.tsx",
  dependencies: ["lucide-react"],
  registryDependencies: ["button"],
  requiredSlots: ["root", "header", "language", "pre", "code", "lineNumber"],
}
