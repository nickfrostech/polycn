<div align="center">
  <a href="https://github.com/nickfrostech/polycn">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/logo-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="./.github/assets/logo-light.svg" />
      <img alt="PolyCN Logo" src="./.github/assets/logo-light.svg" width="240" />
    </picture>
  </a>

  <p align="center">
    <strong>One component contract. Infinite aesthetic forms.</strong>
    <br />
    A polymorphic UI component ecosystem, static registry compiler, and CLI built on
    <a href="https://base-ui.com">Base UI</a>, <a href="https://ui.shadcn.com">shadcn/ui</a>, and <a href="https://tailwindcss.com">Tailwind CSS v4</a>.
  </p>

  <p align="center">
    <a href="https://www.npmjs.com/package/polycn">
      <img src="https://img.shields.io/npm/v/polycn?style=flat-square&color=18181b&label=npm" alt="npm version" />
    </a>
    <a href="https://github.com/nickfrostech/polycn/blob/main/COMPONENTS.md">
      <img src="https://img.shields.io/badge/components-68%20%C3%97%205%20styles-18181b?style=flat-square" alt="68 components x 5 styles" />
    </a>
    <a href="https://base-ui.com">
      <img src="https://img.shields.io/badge/primitives-Base%20UI-18181b?style=flat-square" alt="Base UI" />
    </a>
    <a href="https://tailwindcss.com">
      <img src="https://img.shields.io/badge/styling-Tailwind%20CSS%20v4-18181b?style=flat-square" alt="Tailwind CSS v4" />
    </a>
    <a href="https://github.com/nickfrostech/polycn">
      <img src="https://img.shields.io/badge/license-MIT-18181b?style=flat-square" alt="MIT License" />
    </a>
  </p>

  <p align="center">
    <a href="#why-polycn">Why PolyCN</a> ·
    <a href="#design-systems">Design Systems</a> ·
    <a href="#quick-start">Quick Start</a> ·
    <a href="#cli-reference">CLI</a> ·
    <a href="#component-catalog">Components</a> ·
    <a href="#architecture">Architecture</a> ·
    <a href="#contributing-styles">Contribute a Style</a> ·
    <a href="#local-development">Development</a>
  </p>
</div>

---

## Why PolyCN?

Most UI registries couple **component behavior** with a **single visual style**. Moving from a minimal dashboard to a glassmorphic product or a brutalist landing page usually means rewriting imports, prop signatures, and JSX across your entire codebase.

**PolyCN decouples component contracts from visual aesthetics:**

- **Identical API Across Every Style** — `<Button>`, `<Card>`, `<Dialog>`, `<DataTable>`, and `<Message>` keep the exact same TypeScript props and accessibility semantics regardless of theme.
- **Hot-Swap Aesthetics in One Command** — Switch your entire app between `default`, `frosted`, `crystal`, `brutal`, and `vanguard` (or mix styles per component) with `polycn switch`.
- **Full Code Ownership & Zero Runtime Overhead** — Components compile into clean, self-contained `.tsx` files directly inside your `components/ui/` directory. No opaque runtime theme engine or vendor lock-in.
- **Built on Base UI (`@base-ui/react`)** — Modern WAI-ARIA headless primitives with native Floating UI positioning, clean render props (no `asChild` cloning hacks), and Tailwind CSS v4 + OKLCH semantic tokens.

---

## Design Systems

PolyCN separates broad aesthetic **categories** from specific **style IDs** so multiple styles can coexist cleanly under one family:

| Style ID | Name | Category | Visual Direction |
| :--- | :--- | :--- | :--- |
| `default` | **Default** | `minimal` | Clean, refined Base UI + shadcn/ui baseline with crisp surfaces and balanced spacing |
| `frosted` | **Frosted** | `glass` | Matte translucent glass (`backdrop-blur-3xl`), diffused soft edges, zero glossy rim |
| `crystal` | **Crystal** | `glass` | Clear glossy glassmorphism with diagonal specular sheen, crisp top-edge highlights, and vivid refraction |
| `brutal` | **Brutal** | `brutalist` | Bold 2px borders, hard offset drop shadows, high-contrast surfaces, configurable radius |
| `vanguard` | **Vanguard** | `gaming` | 45° chamfered tactical HUD frames (`clip-path: polygon`), monospace uppercase accents, laser glow |

> **68 components × 5 styles = 340 compiled shadcn-compatible registry items.**

---

## Quick Start

### 1. Initialize PolyCN

Configure `polycn.json` and register the PolyCN registry inside your project's `components.json`:

```bash
pnpm dlx polycn init --style brutal
```

### 2. Add Components

Install one or more components using your configured default style—or override the style per component:

```bash
# Install using the default style from polycn.json
pnpm dlx polycn add button card dialog input-group

# Mix in a different style for a specific component
pnpm dlx polycn add badge --style crystal
```

### 3. Use the Standard Component Contract

Your application code stays completely identical no matter which design system is active:

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

export function LaunchCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Deploy to Production</CardTitle>
        <CardDescription>Same JSX contract across all 5 design systems.</CardDescription>
      </CardHeader>
      <CardContent>
        <Button variant="default" size="lg">
          Ship Release
        </Button>
      </CardContent>
    </Card>
  )
}
```

### 4. Switch Design Systems Anytime

Re-theme every installed PolyCN component in your project with a single command:

```bash
pnpm dlx polycn switch vanguard
```

---

## CLI Reference

```bash
polycn init [--style <style>] [--registry <url>] [--ui-dir <path>]
polycn add <components...> [--style <style>] [--overwrite] [--yes] [--dry-run]
polycn switch <style> [--yes] [--dry-run]
polycn list [--registry <url>]
```

| Command | Description |
| :--- | :--- |
| `polycn init` | Interactive setup for `polycn.json` and `components.json` registry registration |
| `polycn add` | Installs one or more compiled components into your project's `components/ui/` folder |
| `polycn switch` | Detects installed PolyCN components and swaps them to a new design system |
| `polycn list` | Lists all available styles and registry components |

| Flag | Description |
| :--- | :--- |
| `-s, --style <style>` | Target design style (`default`, `frosted`, `crystal`, `brutal`, `vanguard`) |
| `-o, --overwrite` | Overwrite existing component files without prompting |
| `-y, --yes` | Skip confirmation prompts |
| `--dry-run` | Preview changes without writing files |
| `-r, --registry <url>` | Override the registry base URL |
| `--ui-dir <path>` | Override the target UI components directory |

---

## Component Catalog

PolyCN ships **68 production components** across 8 categories (full shadcn/ui parity + AI/agentic UI primitives):

| Category | Count | Included Components |
| :--- | :---: | :--- |
| **Foundation & Essentials** | 14 | `Button`, `Card`, `Input`, `Badge`, `Textarea`, `Label`, `Separator`, `Avatar`, `Alert`, `Progress`, `Skeleton`, `Spinner`, `Kbd`, `Empty` |
| **Form Controls** | 6 | `Checkbox`, `Switch`, `Radio Group`, `Slider`, `Toggle`, `Toggle Group` |
| **Disclosure & Navigation** | 4 | `Tabs`, `Accordion`, `Collapsible`, `Breadcrumb` |
| **Overlays & Menus** | 10 | `Dialog`, `Alert Dialog`, `Sheet`, `Drawer`, `Popover`, `Tooltip`, `Hover Card`, `Dropdown Menu`, `Context Menu`, `Select` |
| **Form Ergonomics** | 7 | `Field`, `Input Group`, `Button Group`, `Native Select`, `Input OTP`, `Item`, `Form` |
| **Layout & Data Display** | 11 | `Table`, `Pagination`, `Scroll Area`, `Aspect Ratio`, `Menubar`, `Navigation Menu`, `Typography`, `Toast`, `Sonner`, `Resizable`, `Sidebar` |
| **Complex Composites** | 8 | `Calendar`, `Date Picker`, `Combobox`, `Command`, `Data Table`, `Carousel`, `Chart`, `Direction` |
| **AI & Agentic UI** | 8 | `Code Block`, `Message`, `Message Scroller`, `Bubble`, `Attachment`, `Marker`, `Questionnaire`, `Trace` |

See [COMPONENTS.md](./COMPONENTS.md) for the complete inventory and Base UI primitive mapping.

---

## Architecture

PolyCN compiles shared behavioral templates with design-specific static recipes at build time:

```mermaid
flowchart TD
  T["registry/components/\n68 Base UI Templates & Schemas"] --> G
  R["registry/designs/<style>/\n5 Static Recipe Packs & OKLCH Tokens"] --> G
  G["@polycn/generator\nRecipe Validator & Static Compiler"] --> J["340 shadcn-Compatible Registry JSONs"]
  J --> C["polycn CLI\ninit · add · switch · list"]
  C --> U["Your Project\nsrc/components/ui/*.tsx"]
```

### Monorepo Structure

```text
polycn/
├── registry/
│   ├── components/         # 68 component schemas & Base UI templates
│   └── designs/            # 5 design packs (default, frosted, crystal, brutal, vanguard)
├── packages/
│   ├── generator/          # @polycn/generator — recipe validator & static registry compiler
│   └── cli/                # polycn — CLI wrapper for init, add, switch, list
├── playground/             # Interactive Vite + React showcase, docs, style matrix & live apps
├── SPECIFICATION.md        # Full architectural specification
└── COMPONENTS.md           # Complete 68-component checklist & primitive mapping
```

---

## Local Development

Requires **Node.js >= 18** and **pnpm**.

```bash
# 1. Install dependencies
pnpm install

# 2. Compile all 68 × 5 registry items and generate playground components
pnpm build:registry

# 3. Build the polycn CLI
pnpm build:cli

# 4. Launch the interactive playground
pnpm dev:playground
```

### Central Command Reference

| Command | What It Does |
| :--- | :--- |
| `pnpm style:new` | Interactive wizard to scaffold a new community style (`registry/designs/<slug>/`) |
| `pnpm dev:style <slug>` | Fast single-style compile + file watcher + dev-only `/studio` workbench |
| `pnpm validate:styles` | Validates every style implements 68/68 components and all required slots |
| `pnpm build:registry` | Compiles all styles into `dist/r/` static JSON + `playground/src/generated/` |
| `pnpm build:registry -- --style=<slug>` | Fast-compiles only `<slug>` (68 items) without rebuilding other styles |
| `pnpm build:cli` | Compiles the `polycn` CLI (`packages/cli`) |
| `pnpm dev:playground` | Launches the full PolyCN website (`/`, `/docs`, `/components`, `/examples`) |
| `pnpm build:playground` | Runs TypeScript check + Vite production build for `playground/` |
| `pnpm build:all` | Rebuilds the full registry + production playground bundle |
| `pnpm lint` | Runs `oxlint` across `playground/` |
| `pnpm test` | Runs the Vitest smoke test suite |

---

## Contributing Styles

Want to contribute your own design system to PolyCN? Fork the repo, run the interactive style wizard, validate all 68 components, and open a PR:

```bash
pnpm style:new
pnpm run validate:styles
```

See **[CONTRIBUTING.md](./CONTRIBUTING.md)** for the complete authoring guidelines and PR checklist.

---

## Documentation

- **[SPECIFICATION.md](./SPECIFICATION.md)** — Architecture, style taxonomy, Base UI standard, and graceful degradation policy
- **[COMPONENTS.md](./COMPONENTS.md)** — Full 68-component catalog and parity matrix
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** — How to scaffold, validate, and submit a community design style

## License

MIT © [Nick Frost](https://github.com/nickfrostech)
