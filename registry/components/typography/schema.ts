import type { ComponentSchema } from "../../types"

export const typographySchema: ComponentSchema = {
  name: "typography",
  title: "Typography",
  description:
    "Semantic typographic primitives for headings, paragraphs, blockquotes, lists, and inline code.",
  targetPath: "ui/typography.tsx",
  dependencies: [],
  registryDependencies: [],
  requiredSlots: [
    "h1",
    "h2",
    "h3",
    "h4",
    "p",
    "blockquote",
    "list",
    "inlineCode",
    "lead",
    "large",
    "small",
    "muted",
  ],
}
