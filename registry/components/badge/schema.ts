import type { ComponentSchema } from "../../types"

export const badgeSchema: ComponentSchema = {
  name: "badge",
  title: "Badge",
  description: "Displays a badge or a component that looks like a badge.",
  targetPath: "ui/badge.tsx",
  dependencies: ["@base-ui/react", "class-variance-authority"],
  registryDependencies: [],
  requiredVariants: {
    variant: ["default", "secondary", "destructive", "outline", "ghost", "link"],
  },
  variantFallbacks: {
    variant: {
      ghost: "outline",
      link: "ghost",
      secondary: "outline",
    },
  },
}
