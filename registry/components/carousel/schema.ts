import type { ComponentSchema } from "../../types"

export const carouselSchema: ComponentSchema = {
  name: "carousel",
  title: "Carousel",
  description:
    "Touch and keyboard accessible carousel slider powered by embla-carousel-react.",
  targetPath: "ui/carousel.tsx",
  dependencies: ["embla-carousel-react", "lucide-react"],
  registryDependencies: ["button"],
  requiredSlots: ["root", "navButton"],
}
