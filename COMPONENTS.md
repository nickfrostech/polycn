# PolyCN — Component Roadmap & Checklist

> **Parity Target:** Full **shadcn/ui** component catalog (**65 / 65** upstream `registry:ui` parity + 3 composites = **68 components**) built on **`@base-ui/react`** + **Tailwind CSS v4**.
> **Active Design Styles (5):** `default` (`minimal`) · `frosted` (`glass`) · `crystal` (`glass`) · `brutal` (`brutalist`) · `vanguard` (`gaming`)
> **Progress:** **68 / 68** components built (`340` compiled registry items) — **100% Complete!**

---

## Completed Foundation (3 / 3)

- [x] **Button** — `VariantRecipe` · `@base-ui/react` (`Button`)
- [x] **Card** — `SlotRecipe` · Pure Tailwind (`Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`)
- [x] **Input** — `VariantRecipe` · `@base-ui/react` (`Input`)

---

## Section 1 — Visual Essentials & Feedback (11 / 11)
*Fastest visual payoff across all 5 styles; pure Tailwind or minimal primitives.*

- [x] **Badge** — `VariantRecipe` · Status pills, tags, and counters
- [x] **Textarea** — `VariantRecipe` · Multi-line text input matching `Input` contract
- [x] **Label** — `VariantRecipe` · Form field labels
- [x] **Separator** — `VariantRecipe` · `@base-ui/react` (`Separator`) horizontal/vertical divider
- [x] **Avatar** — `SlotRecipe` · `@base-ui/react` (`Avatar`) image + fallback
- [x] **Alert** — `SlotRecipe` · Callout banners (`default`, `destructive`)
- [x] **Progress** — `SlotRecipe` · `@base-ui/react` (`Progress`) progress bar
- [x] **Skeleton** — `VariantRecipe` · Animated loading placeholder
- [x] **Spinner** — `VariantRecipe` · Loading indicator
- [x] **Kbd** — `VariantRecipe` · Keyboard shortcut keycap display
- [x] **Empty** — `SlotRecipe` · Empty state container *(integrates `@esvigy/react` illustrations)*

---

## Section 2 — Core Form Controls (6 / 6)
*Interactive form primitives powered by `@base-ui/react`.*

- [x] **Checkbox** — `SlotRecipe` · `@base-ui/react` (`Checkbox`)
- [x] **Switch** — `SlotRecipe` · `@base-ui/react` (`Switch`)
- [x] **Radio Group** — `SlotRecipe` · `@base-ui/react` (`RadioGroup`, `Radio`)
- [x] **Slider** — `SlotRecipe` · `@base-ui/react` (`Slider`)
- [x] **Toggle** — `VariantRecipe` · `@base-ui/react` (`Toggle`)
- [x] **Toggle Group** — `SlotRecipe` · `@base-ui/react` (`ToggleGroup`)

---

## Section 3 — Disclosure, Tabs & Navigation Helpers (4 / 4)

- [x] **Tabs** — `SlotRecipe` · `@base-ui/react` (`Tabs`)
- [x] **Accordion** — `SlotRecipe` · `@base-ui/react` (`Accordion`)
- [x] **Collapsible** — `SlotRecipe` · `@base-ui/react` (`Collapsible`)
- [x] **Breadcrumb** — `SlotRecipe` · Semantic navigation trail

---

## Section 4 — Overlays, Menus & Dialogs (10 / 10)
*Floating and modal surfaces powered by `@base-ui/react`.*

- [x] **Dialog** — `SlotRecipe` · `@base-ui/react` (`Dialog`)
- [x] **Alert Dialog** — `SlotRecipe` · `@base-ui/react` (`AlertDialog`)
- [x] **Sheet** — `SlotRecipe` · Side slide-over built on `@base-ui/react` (`Dialog`)
- [x] **Drawer** — `SlotRecipe` · `@base-ui/react` (`Drawer`) swipeable drawer
- [x] **Popover** — `SlotRecipe` · `@base-ui/react` (`Popover`)
- [x] **Tooltip** — `SlotRecipe` · `@base-ui/react` (`Tooltip`)
- [x] **Hover Card** — `SlotRecipe` · `@base-ui/react` (`PreviewCard`)
- [x] **Dropdown Menu** — `SlotRecipe` · `@base-ui/react` (`Menu`)
- [x] **Context Menu** — `SlotRecipe` · `@base-ui/react` (`ContextMenu`)
- [x] **Select** — `SlotRecipe` · `@base-ui/react` (`Select`)

---

## Section 5 — Form Ergonomics & Input Groups (6 / 6)

- [x] **Field** — `SlotRecipe` · Composable label, description, legend & error wrapper
- [x] **Input Group** — `SlotRecipe` · Input/Textarea with inline or block addons & action buttons
- [x] **Button Group** — `SlotRecipe` · Attached horizontal/vertical button bar (`@base-ui/react/use-render`)
- [x] **Native Select** — `SlotRecipe` · Styled native `<select>` element (`sm` | `default`)
- [x] **Input OTP** — `SlotRecipe` · One-time passcode segmented input (`input-otp`)
- [x] **Item** — `SlotRecipe` · Generic list/row item with media, title, description & actions (`@base-ui/react/use-render`)
- [x] **Form** — `SlotRecipe` · `react-hook-form` wrapper (`Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`)

---

## Section 6 — Layout, Navigation Bars & Data Display (10 / 10)

- [x] **Table** — `SlotRecipe` · Styled semantic HTML table primitives
- [x] **Pagination** — `SlotRecipe` · Page navigation controls
- [x] **Scroll Area** — `SlotRecipe` · `@base-ui/react` (`ScrollArea`) custom scrollbars
- [x] **Aspect Ratio** — `SlotRecipe` · Responsive aspect-ratio container
- [x] **Menubar** — `SlotRecipe` · `@base-ui/react` (`Menubar`) desktop-style menu bar
- [x] **Navigation Menu** — `SlotRecipe` · `@base-ui/react` (`NavigationMenu`) top site nav
- [x] **Typography** — `SlotRecipe` · Headings, paragraphs, blockquotes & inline code
- [x] **Toast** — `SlotRecipe` · `@base-ui/react` (`Toast`) notification stack
- [x] **Sonner** — `SlotRecipe` · `sonner` toast provider with PolyCN style theming
- [x] **Resizable** — `SlotRecipe` · Split-pane resizable panels (`react-resizable-panels`)
- [x] **Sidebar** — `SlotRecipe` · Collapsible application sidebar layout

---

## Section 7 — Complex & Third-Party Composite Widgets (8 / 8)
*Requires specialized dependencies (`react-day-picker`, `@tanstack/react-table`, `recharts`, `embla-carousel`, etc.).*

- [x] **Calendar** — Date grid (`react-day-picker`)
- [x] **Date Picker** — `Popover` + `Calendar` composite
- [x] **Combobox** — `@base-ui/react` (`Combobox`) searchable select
- [x] **Command** — Command palette (`cmdk`)
- [x] **Data Table** — Sortable/filterable table (`@tanstack/react-table`)
- [x] **Carousel** — Touch/keyboard slider (`embla-carousel-react`)
- [x] **Chart** — Themed charts (`recharts`)
- [x] **Direction** — RTL/LTR direction provider (`@base-ui/react` `DirectionProvider`)

---

## Section 8 — AI & Agentic Web Components (8 / 8)
*High-value components for AI interfaces & the Open Agentic Web Challenge (`HACKATHON_CONTEXT.md`).*

- [x] **Code Block** — Syntax-highlighted code viewer with copy button
- [x] **Message** — Chat message container (user/assistant roles)
- [x] **Message Scroller** — Auto-scrolling chat viewport
- [x] **Bubble** — Styled chat message bubble
- [x] **Attachment** — File/image attachment pill & preview
- [x] **Trace** — Agent reasoning / tool-call execution trace timeline
- [x] **Marker** — Inline citation / reference marker
- [x] **Questionnaire** — Structured multi-step / clarifying question prompt card

---

## Workflow Per Component

> **Upstream Reference Rule:** Every component's canonical template (`template.ts`) and `default` style recipe (`registry/designs/default/<name>.ts`) MUST use the live upstream **shadcn/ui Base UI** registry item (`https://ui.shadcn.com/r/styles/base-vega/<name>.json`) as the reference for exact props, subcomponents, `@base-ui/react` primitives, `data-slot` attributes, and default Tailwind styling. **Do not add non-standard `size`/`variant` props** that don't exist in upstream shadcn/ui — users override dimensions via `className`.

For every component checked off above:
1. Fetch the live upstream shadcn/ui Base UI item from `https://ui.shadcn.com/r/styles/base-vega/<name>.json`.
2. Create `registry/components/<name>/schema.ts` and `template.ts` matching the upstream contract.
3. Create `registry/designs/default/<name>.ts` directly from the upstream `base-vega` styling, then author the 4 PolyCN style recipes (`frosted`, `crystal`, `brutal`, `vanguard`).
4. Register the component & recipes in `registry/index.ts`.
5. Run `pnpm run build:registry` (`@polycn/generator`) to validate & emit `dist/r/{style}/{name}.json` + `playground/src/generated/{style}/{name}.tsx`.
6. Add a live preview row to the **Playground Matrix** (`playground/src/App.tsx`) and verify `pnpm run build:playground`.
