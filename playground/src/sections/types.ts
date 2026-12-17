import type React from "react"
import {
  Crosshair,
  Droplets,
  Layers,
  SlidersHorizontal,
  Square,
} from "lucide-react"

export type StyleId = "default" | "frosted" | "crystal" | "brutal" | "vanguard"

export type SectionId =
  | "essentials"
  | "forms-disclosure"
  | "overlays"
  | "form-ergonomics"
  | "layout-data"
  | "complex-widgets"
  | "charts"
  | "ai-agentic"

export interface ComponentRow {
  id: string
  title: string
  primitive: string
  renderCell: (style: StyleId) => React.ReactNode
}

export interface SectionMeta {
  id: SectionId
  label: string
  components: { id: string; title: string }[]
}

export const STYLES: {
  id: StyleId
  label: string
  category: string
  tagline: string
  icon: typeof Square
  cellBg: string
}[] = [
  {
    id: "default",
    label: "Default",
    category: "minimal",
    tagline: "Refined Base UI baseline",
    icon: Square,
    cellBg: "bg-background",
  },
  {
    id: "frosted",
    label: "Frosted",
    category: "glass",
    tagline: "Pure matte background blur",
    icon: Layers,
    cellBg:
      "bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.22),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(56,189,248,0.22),transparent_55%)] bg-neutral-100/70 dark:bg-neutral-950",
  },
  {
    id: "crystal",
    label: "Crystal",
    category: "glass",
    tagline: "Clear specular glassmorphism",
    icon: Droplets,
    cellBg:
      "bg-[radial-gradient(circle_at_15%_15%,rgba(168,85,247,0.45),transparent_50%),radial-gradient(circle_at_85%_30%,rgba(14,165,233,0.42),transparent_50%),radial-gradient(circle_at_50%_90%,rgba(236,72,153,0.35),transparent_55%)] bg-indigo-100/70 dark:bg-slate-950",
  },
  {
    id: "brutal",
    label: "Brutal",
    category: "brutalist",
    tagline: "Thick borders & hard shadows",
    icon: SlidersHorizontal,
    cellBg: "bg-amber-50/40 dark:bg-neutral-950",
  },
  {
    id: "vanguard",
    label: "Vanguard",
    category: "gaming",
    tagline: "Tactical chamfers & laser glow",
    icon: Crosshair,
    cellBg: "bg-neutral-100/80 dark:bg-neutral-950",
  },
]

export const SECTIONS: SectionMeta[] = [
  {
    id: "essentials",
    label: "Essentials",
    components: [
      { id: "button", title: "Button" },
      { id: "card", title: "Card" },
      { id: "input", title: "Input" },
      { id: "badge", title: "Badge" },
      { id: "textarea", title: "Textarea" },
      { id: "label", title: "Label" },
      { id: "separator", title: "Separator" },
      { id: "avatar", title: "Avatar" },
      { id: "alert", title: "Alert" },
      { id: "progress", title: "Progress" },
      { id: "skeleton", title: "Skeleton" },
      { id: "spinner", title: "Spinner" },
      { id: "kbd", title: "Kbd" },
      { id: "empty", title: "Empty" },
    ],
  },
  {
    id: "forms-disclosure",
    label: "Forms & Disclosure",
    components: [
      { id: "checkbox", title: "Checkbox" },
      { id: "switch", title: "Switch" },
      { id: "radio-group", title: "Radio Group" },
      { id: "slider", title: "Slider" },
      { id: "toggle", title: "Toggle" },
      { id: "toggle-group", title: "Toggle Group" },
      { id: "tabs", title: "Tabs" },
      { id: "accordion", title: "Accordion" },
      { id: "collapsible", title: "Collapsible" },
      { id: "breadcrumb", title: "Breadcrumb" },
    ],
  },
  {
    id: "overlays",
    label: "Overlays & Menus",
    components: [
      { id: "dialog", title: "Dialog" },
      { id: "alert-dialog", title: "Alert Dialog" },
      { id: "sheet", title: "Sheet" },
      { id: "drawer", title: "Drawer" },
      { id: "popover", title: "Popover" },
      { id: "tooltip", title: "Tooltip" },
      { id: "hover-card", title: "Hover Card" },
      { id: "dropdown-menu", title: "Dropdown Menu" },
      { id: "context-menu", title: "Context Menu" },
      { id: "select", title: "Select" },
    ],
  },
  {
    id: "form-ergonomics",
    label: "Form Ergonomics",
    components: [
      { id: "field", title: "Field" },
      { id: "input-group", title: "Input Group" },
      { id: "button-group", title: "Button Group" },
      { id: "native-select", title: "Native Select" },
      { id: "input-otp", title: "Input OTP" },
      { id: "item", title: "Item" },
      { id: "form", title: "Form" },
    ],
  },
  {
    id: "layout-data",
    label: "Layout & Data",
    components: [
      { id: "table", title: "Table" },
      { id: "pagination", title: "Pagination" },
      { id: "scroll-area", title: "Scroll Area" },
      { id: "aspect-ratio", title: "Aspect Ratio" },
      { id: "menubar", title: "Menubar" },
      { id: "navigation-menu", title: "Navigation Menu" },
      { id: "typography", title: "Typography" },
      { id: "toast", title: "Toast" },
      { id: "resizable", title: "Resizable" },
      { id: "sidebar", title: "Sidebar" },
      { id: "sonner", title: "Sonner" },
    ],
  },
  {
    id: "complex-widgets",
    label: "Complex Widgets",
    components: [
      { id: "calendar", title: "Calendar" },
      { id: "date-picker", title: "Date Picker" },
      { id: "combobox", title: "Combobox" },
      { id: "command", title: "Command" },
      { id: "data-table", title: "Data Table" },
      { id: "carousel", title: "Carousel" },
      { id: "direction", title: "Direction" },
    ],
  },
  {
    id: "charts",
    label: "Charts",
    components: [{ id: "chart", title: "Chart" }],
  },
  {
    id: "ai-agentic",
    label: "AI & Agentic",
    components: [
      { id: "code-block", title: "Code Block" },
      { id: "message", title: "Message" },
      { id: "message-scroller", title: "Message Scroller" },
      { id: "bubble", title: "Bubble" },
      { id: "attachment", title: "Attachment" },
      { id: "trace", title: "Trace" },
      { id: "marker", title: "Marker" },
      { id: "questionnaire", title: "Questionnaire" },
    ],
  },
]

export const ALL_COMPONENTS = SECTIONS.flatMap((section) =>
  section.components.map((comp) => ({ ...comp, sectionId: section.id }))
)

export function pick<T>(map: Record<StyleId, T>, style: StyleId): T {
  return map[style]
}
