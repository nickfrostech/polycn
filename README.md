# PolyCN

> **One component contract. Infinite aesthetic forms.**

PolyCN (**Polymorphic Component Network**) is an open-source polymorphic UI component ecosystem, static registry compiler, and CLI built on **shadcn/ui**, **Base UI (`@base-ui/react`)**, and **Tailwind CSS v4**.

Use the exact same React component API (`<Button>`, `<Card>`, `<Dialog>`, `<DataTable>`, `<Message>`, etc.) across multiple visual design systems—and hot-swap your entire app's aesthetic with a single CLI command without rewriting JSX or prop signatures.

---

## Highlights

- **68 Components × 5 Design Systems = 340 Compiled Registry Items** — Full shadcn/ui parity plus AI/agentic UI primitives (`Message`, `Bubble`, `Trace`, `CodeBlock`, `Questionnaire`, `Attachment`, `Marker`, `MessageScroller`).
- **Base UI (`@base-ui/react`) Standard** — Accessible WAI-ARIA primitives without `asChild` cloning hacks, with native Floating UI positioning and modern CSS transitions.
- **Tailwind CSS v4 Native** — OKLCH semantic color tokens, `@theme` variables, and `data-slot` attributes.
- **Zero Runtime Overhead** — Components compile into self-contained, developer-owned `.tsx` files directly in your project's `components/ui/` directory.
- **Instant Style Switching** — Switch between `default`, `frosted`, `crystal`, `brutal`, and `vanguard` (or mix styles per component) via `polycn switch`.

---

## Design Systems

PolyCN separates aesthetic **Categories** from **Style IDs** so multiple styles can coexist cleanly within the same family:

| Style ID | Label | Category | Visual Direction |
| :--- | :--- | :--- | :--- |
| `default` | **Default** | `minimal` | Clean, refined Base UI + shadcn/ui baseline |
| `frosted` | **Frosted** | `glass` | Matte background blur (`backdrop-blur-3xl`), diffused translucency, borderless softness |
| `crystal` | **Crystal** | `glass` | Glossy glassmorphism with specular sheen, crisp top-edge highlights, and vivid refraction |
| `brutal` | **Brutal** | `brutalist` | Thick 2px borders, hard offset drop shadows, high-contrast surfaces |
| `vanguard` | **Vanguard** | `gaming` | 45° chamfered tactical HUD frames (`clip-path: polygon`), monospace accents, laser glow |

---

## Quick Start (CLI)

Initialize PolyCN in your React + Tailwind CSS v4 project and install components:

```bash
# Initialize polycn.json and register the PolyCN registry in components.json
pnpm dlx polycn init --style brutal

# Add components using your configured style
pnpm dlx polycn add button card dialog input-group

# Override style for a specific component
pnpm dlx polycn add badge --style crystal

# Hot-swap all installed components to another design system
pnpm dlx polycn switch vanguard

# List available styles and components
pnpm dlx polycn list
```

Your application code stays identical regardless of the active style:

```tsx
import { Button } from "@/components/ui/button";

export function HeroActions() {
  return (
    <Button variant="default" size="lg">
      Get Started
    </Button>
  );
}
```

---

## Architecture

PolyCN decouples **behavior and API contracts** from **visual styling**:

```text
registry/components/<name>/   (Shared Base UI templates + TypeScript schemas)
            +
registry/designs/<style>/     (Static Tailwind recipes + OKLCH tokens)
            │
            ▼
   @polycn/generator          (Build-time recipe validator + registry compiler)
            │
            ▼
  shadcn-compatible JSON      (340 compiled items + playground generated components)
            │
            ▼
       polycn CLI             (Installs & hot-swaps developer-owned components/ui/*.tsx)
```

---

## Monorepo Structure

```text
polycn/
├── registry/
│   ├── components/           # 68 component schemas & templates (Base UI + Tailwind v4)
│   └── designs/              # 5 design system packs (default, frosted, crystal, brutal, vanguard)
├── packages/
│   ├── generator/            # @polycn/generator — recipe validator & static registry compiler
│   └── cli/                  # polycn — CLI wrapper (init, add, switch, list)
├── playground/               # Interactive Vite + React showcase, docs, matrix & live website demos
├── SPECIFICATION.md          # Full architectural specification
└── COMPONENTS.md             # Complete 68-component catalog & parity checklist
```

---

## Local Development

Requires **Node.js >= 18** and **pnpm**.

```bash
# Install workspace dependencies
pnpm install

# Compile all 68 × 5 registry items and generate playground components
pnpm build:registry

# Build the CLI package
pnpm build:cli

# Run the interactive playground
pnpm dev:playground

# Run full build, lint, and smoke tests
pnpm build:all
pnpm lint
pnpm test
```

---

## Documentation

- [SPECIFICATION.md](./SPECIFICATION.md) — Architecture, style taxonomy, and design principles
- [COMPONENTS.md](./COMPONENTS.md) — Full 68-component inventory and Base UI mapping

## License

MIT © Nick Frost
