# PolyCN: Project Concept, Architecture and Development Plan

> **Core Principle:** *One API. Many design systems. Developer-owned code.*

- **Project Name:** PolyCN (Polymorphic Component Network)
- **Repository:** `https://github.com/nickfrostech/polycn` (personal profile, not org)
- **npm Package:** `polycn` (published)
- **Category:** Open-source UI component ecosystem, design system registry, and code generator
- **Foundation:** shadcn/ui, Base UI (`@base-ui/react`), React, TypeScript, Tailwind CSS v4
- **Headless Primitive Standard:** Base UI (`@base-ui/react`) by MUI & Floating UI team

---

## 1. Project Overview

**PolyCN** is a polymorphic design system platform built on top of the shadcn/ui ecosystem. It allows developers to use the exact same component API across multiple visual design styles without rewriting their application UI whenever they want to change, rebrand, or update their look and feel.

Instead of building a separate, siloed component library for every visual style, PolyCN maintains **shared component templates** and provides different visual implementations through **design recipes, tokens, and optional custom templates**.

### The Developer Experience
A developer selects their design system (e.g. Glass, Neobrutalism, Material-inspired, Game UI, 8-bit):

```tsx
import { Button } from "@/components/ui/button";

export default function Example() {
  return (
    <Button variant="default" size="lg">
      Get Started
    </Button>
  );
}
```

The application code remains strictly identical. The generated `Button` implementation changes to match the chosen visual style.

---

## 2. The Problem PolyCN Solves

While developers have access to many UI registries (shadcn/ui, 8bitcn, Neobrutalism, various Glass UI collections), each collection comes with its own:
- Unique component APIs & props
- Incompatible styling conventions
- Differing dependencies (Radix vs. Base UI vs. raw primitives)

### What this causes:
1. **Vendor Lock-in / Cost of Redesign:** Switching design systems requires rewriting component imports, prop signatures, and JSX structure.
2. **Visual Inconsistency:** Combining components from multiple third-party registries produces a disjointed UI.
3. **Redundant Code Maintenance:** Maintaining separate component libraries across different aesthetics introduces massive duplicate code.

### The PolyCN Solution:
```
Developer's Application
          │
          ▼
PolyCN Component API Contract (Shared Props & Semantics)
          │
          ▼
Selected Design System (Glass, Neobrutalism, Material, Game UI...)
          │
          ▼
Generated React Components (Tailwind + Base UI Primitives)
          │
          ▼
Developer-Owned Code (In user's `components/ui/` folder)
```

---

## 3. Style Taxonomy: Categories vs. Style Names

To allow multiple related styles to coexist cleanly under the same aesthetic family, **PolyCN separates broad Categories from specific Style Names** (never hogging an entire category name like `glass` or `game` for a single style):

| Style ID | Display Label | Category | Visual Characteristics |
| :--- | :--- | :--- | :--- |
| **`default`** | **Default** | `minimal` | Standard refined Base UI + shadcn/ui baseline |
| **`frosted`** | **Frosted** | `glass` | Pure matte background blur (`backdrop-blur-3xl`), borderless diffused translucency, zero glossy rim |
| **`crystal`** | **Crystal** | `glass` | Clear glossy glassmorphism with diagonal specular sheen, crisp inset top-edge highlight, and vivid backdrop refraction |
| **`brutal`** | **Brutal** | `brutalist` | Thick 2px borders, hard offset drop shadows, high contrast, customizable `--poly-brutal-radius` (defaults to `0px`) |
| **`vanguard`** | **Vanguard** | `gaming` | 45° chamfered tactical HUD frames (`clip-path: polygon`), monospace uppercase typography, theme-keyed laser glow |

*Future styles slot cleanly into existing categories (e.g., `pixel` / `rpg` / `arcade` under `gaming`, `liquid` under `glass`, `swiss` / `ink` under `brutalist`).*

---

## 4. The Core Architectural Decision

PolyCN utilizes **shared component templates + design-specific recipes**, backed by an **escape hatch** for designs requiring structural alterations.

### Layer 1: Component Templates (`registry/components/`)
Defines shared structure, accessibility attributes, keyboard behavior, and standard props (`variant`, `size`, `className`, `disabled`, `children`).

### Layer 2: Design Recipes (`registry/designs/<style>/`)
Data objects defining how a component looks in a specific theme:
- Base Tailwind classes
- Variant mappings (`default`, `secondary`, `destructive`, `outline`, `ghost`, etc.)
- Size classes (`sm`, `md`, `lg`, `icon`)
- Pseudo-states (`hover`, `focus`, `active`, `disabled`)
- Theme tokens (radii, shadows, blur amounts)

### Layer 3: Custom Implementations / Exceptions (`registry/designs/<style>/exceptions/`)
For complex styles (like a sci-fi/game HUD button with SVG corner accents or multi-layered DOM nodes), an exception component can be provided. It **must still strictly satisfy the public PolyCN component contract**.

```
Implementation Tiers:
Level 1: Recipe-only (90% of components: shared JSX + swappable classes)
Level 2: Recipe + Slots (Shared JSX with decorative SVGs/accents)
Level 3: Custom Implementation (Custom JSX, identical public TypeScript API)
```

### 4.1. Headless Primitive Foundation: Base UI Standard
PolyCN standardizes on **Base UI (`@base-ui/react`)** as its foundational headless layer (the modern standard supported by shadcn/ui):
- **Why Base UI over Radix UI:** Eliminates the clunky `asChild` / `<Slot>` element cloning hacks in favor of clean render props, integrates natively with Floating UI, supports modern CSS transitions (`@starting-style`), and installs as a single unified package (`@base-ui/react`).
- **Tailwind v4 Native:** Full compatibility with `@theme`, OKLCH semantic palettes, and data-attributes (`data-slot="button"`).

### 4.2. Style-Specific Effects & Graceful Degradation Policy
Certain aesthetics feature unique visual effects (e.g. Game HUD corner chamfers `cut="left" | "right"`, Neobrutalism shadow depths, Glass blur intensity):
1. **Authentic Defaults (Zero Prop Requirement):** Core stylistic traits are baked directly into the default recipe. `<Button variant="default">` automatically renders with the signature chamfered cut corners in Game HUD, or thick borders and hard shadows in Neobrutalism, without requiring extra props.
2. **Graceful Degradation for Optional Props:** When a recipe exposes an optional stylistic lever (e.g. `cut?: "left" | "right"` on Game HUD), other design systems simply ignore the prop without throwing TypeScript or runtime errors upon theme switching.
3. **Micro-Adjustments via `className`:** Specific local glows or shadows can always be passed via standard Tailwind classes and are merged safely via `cn()`.

---

## 5. Distribution Architecture & Code Generation

PolyCN adopts a **dual-distribution architecture** that combines official `shadcn` custom registry standards with a lightweight, branded CLI wrapper.

```
┌─────────────────────────────────────────────────────────────┐
│                      PolyCN Cloud Registry                  │
│          Static JSON Registry (shadcn-compliant)            │
│       https://polycn.dev/r/{glass|neobrutalism|default}/    │
└──────────────────────────────┬──────────────────────────────┘
                               │
            ┌──────────────────┴──────────────────┐
            ▼                                     ▼
   [Native shadcn Integration]             [Thin PolyCN CLI Wrapper]
   `components.json` + `shadcn add`        `pnpm dlx polycn add`
   pnpm dlx shadcn add @polycn/button      `pnpm dlx polycn switch <style>`
```

### 5.1. Build-Time Static Registry Compilation
Instead of dynamically parsing ASTs or doing fragile text replacement on user machines:
1. A central build script merges `(template.tsx + recipe.ts) => registry:ui item`.
2. Variants are inlined into a standard `cva` definition directly inside the resulting `.tsx`.
3. The compiled standalone component is serialized into static registry JSON following the official `registry-item.json` schema:
   ```json
   {
     "$schema": "https://ui.shadcn.com/schema/registry-item.json",
     "name": "button",
     "type": "registry:ui",
     "title": "Button",
     "description": "Button component styled with the Glass design system.",
     "dependencies": ["@base-ui/react"],
     "devDependencies": [],
     "registryDependencies": [],
     "files": [
       {
         "path": "ui/button.tsx",
         "content": "import * as React from 'react'...\nexport function Button() { ... }",
         "type": "registry:ui"
       }
     ],
     "cssVars": {
       "light": {
         "--glass-border": "rgba(255, 255, 255, 0.2)"
       },
       "dark": {
         "--glass-border": "rgba(255, 255, 255, 0.08)"
       }
     }
   }
   ```
4. Output files are 100% single-file and self-contained in `@/components/ui/button.tsx` with zero runtime dependency on PolyCN.

### 5.2. How the Registry Works Mechanically Under the Hood
When a user or the `polycn` CLI triggers component installation:
1. **Reads `components.json` & `polycn.json`:** Reads user project aliases (`@/components/ui`, `@/lib/utils`), active style, Tailwind configuration type, and framework settings.
2. **Fetches Static JSON:** Retrieves the pre-compiled registry JSON payload from the CDN / static server.
3. **Automated Dependency Installation:** Detects declared npm packages (`@base-ui/react`) and installs them automatically using the user's active package manager (`pnpm`, `bun`, `npm`, or `yarn`).
4. **Import Alias Rewriting:** Dynamically re-maps import paths in the generated code to match the user's project setup (e.g. converting `@/lib/utils` to `~/lib/utils` or `src/lib/utils`).
5. **Atomic File Emission:** Writes the self-contained `.tsx` file into the target directory (`@/components/ui/button.tsx`).
6. **CSS Token Injection:** Automatically appends any custom design tokens declared in `cssVars` directly into the user's `globals.css` under `:root` and `.dark`.

### 5.3. Registry Endpoint Structure
PolyCN organizes static JSON files by design system namespaces:
```
https://polycn.dev/r/
├── default/
│   ├── button.json
│   ├── card.json
│   └── input.json
├── glass/
│   ├── button.json
│   ├── card.json
│   └── input.json
└── neobrutalism/
    ├── button.json
    ├── card.json
    └── input.json
```
Both `glass/button.json` and `neobrutalism/button.json` target the exact same file path (`@/components/ui/button.tsx`) and fulfill the exact same TypeScript prop contract.

### 5.4. Division of Labor: PolyCN vs. shadcn Engine
Adopting the shadcn registry format creates a clean separation of concerns:

| Domain | Responsible Layer | What It Handles |
| :--- | :--- | :--- |
| **Component Contracts** | **PolyCN** | Standardizes props, variants, sizes, and states across all designs. |
| **Design Recipes** | **PolyCN** | Defines theme-specific Tailwind classes, shadows, borders, and tokens. |
| **Compiler & Validator** | **PolyCN** | Pre-compiles `(template + recipe) => TSX` and validates 100% contract coverage. |
| **Migration Engine** | **PolyCN CLI** | Handles `polycn switch <style>` bulk re-installation, safety checks, and backups. |
| **Interactive Showcase** | **PolyCN Web** | Live playground allowing developers to toggle between designs on the same UI. |
| **Registry Schema & Spec** | **shadcn Registry** | Standardized JSON distribution schema (`registry-item.json`). |
| **Package Management** | **shadcn Engine** | Installing dependencies via `pnpm`, `npm`, `bun`, or `yarn`. |
| **Local File Writing** | **shadcn Engine** | Resolving `tsconfig.json` path aliases and safely writing `.tsx` files. |

### 5.5. Principle Conformity Matrix
Every core architectural requirement is fully satisfied by the shadcn registry standard:

| PolyCN Principle | Registry Implementation | Conformity |
| :--- | :--- | :--- |
| **Developer-Owned Code** | Raw TSX source written directly to developer's codebase. | **100% Match** |
| **Zero Runtime Lock-in** | No `polycn` package required in application dependencies. | **100% Match** |
| **One API, Multiple Designs** | Distinct endpoints emit distinct visual code sharing identical props. | **100% Match** |
| **Design Tokens & CSS Variables** | Native `cssVars` property injects light/dark tokens to `globals.css`. | **100% Match** |
| **Structural Exceptions (Level 3)** | `files: []` array supports multi-file decorative slots and helpers. | **100% Match** |
| **Universal Tooling Support** | Works with standard Next.js, Vite, Remix, Astro, and Tailwind. | **100% Match** |

### 5.6. The Thin Branded CLI Wrapper (`polycn`)
The `polycn` CLI (~100-150 lines of TypeScript) provides a branded, seamless developer experience:
- Detects package manager (`pnpm`, `npm`, `bun`, `yarn`).
- Reads active style from `polycn.json` (or CLI `--style` flag).
- Proxies component installation to `pnpm dlx shadcn@latest add <registry-url>` with `stdio: "inherit"`.
- Offloads file formatting, path alias resolution (`@/`), and package installation to the battle-tested shadcn engine.

---

## 6. Migration & Re-Theming Engine (`polycn switch`)

The primary limitation of traditional registries is that changing themes requires manual, component-by-component re-installation. PolyCN solves this with automated style migration.

Because PolyCN enforces a **strictly identical public component API**, application code (e.g. `<Button variant="outline" size="lg">`) **does not change** when switching styles.

### Migration Lifecycle (`polycn switch <new-style>`):

```
Developer runs: pnpm dlx polycn switch neobrutalism
                       │
                       ▼
1. Scan: Identify all existing PolyCN components in `@/components/ui/`
                       │
                       ▼
2. Safety Check:
   - Verify Git status (warn if uncommitted changes exist)
   - Create automatic backup of current files to `.polycn/backup/<timestamp>/`
                       │
                       ▼
3. Bulk Re-Installation:
   - For each detected component, run `shadcn add https://polycn.dev/r/neobrutalism/<comp>.json --overwrite`
                       │
                       ▼
4. Update Project Config:
   - Update `polycn.json` -> `"style": "neobrutalism"`
   - Update `components.json` registry pointer
                       │
                       ▼
5. Result: Whole application is re-themed. Local custom edits can be reviewed via `git diff`.
```

---

## 7. Proposed Repository Structure

```
polycn/
├── apps/
│   ├── web/              # Showcase gallery & documentation site (Next.js)
│   └── registry/         # Static registry server hosting `/r/{style}/{comp}.json`
│
├── packages/
│   ├── cli/              # Thin PolyCN CLI wrapper (`init`, `add`, `switch`, `list`)
│   │   └── src/index.ts  # (~120 lines proxying to shadcn)
│   │
│   └── generator/        # Build script compiling (templates + recipes) => registry JSON
│       ├── build.ts
│       └── validator.ts  # Validates 100% contract coverage per recipe
│
├── registry/
│   ├── components/       # Canonical templates & API contracts
│   │   ├── button/
│   │   │   ├── template.tsx
│   │   │   └── schema.ts
│   │   ├── card/
│   │   └── input/
│   │
│   └── designs/          # Design recipes & tokens
│       ├── default/
│       ├── glass/
│       │   ├── tokens.ts
│       │   ├── button.ts
│       │   └── card.ts
│       ├── neobrutalism/
│       └── game/
│           └── exceptions/
│               └── button.tsx
│
├── package.json
└── pnpm-workspace.yaml
```

---

## 8. Initial Scope (Proof of Concept)

To validate the architecture before expanding:

### 5 Styles (Grouped by Category):
1. **`default`** (`minimal`) — Refined clean Base UI + shadcn baseline
2. **`frosted`** (`glass`) — Pure matte background blur, borderless diffused translucency
3. **`crystal`** (`glass`) — Clear glossy glassmorphism with specular highlights
4. **`brutal`** (`brutalist`) — High-contrast thick borders, hard offset shadows, customizable `--poly-brutal-radius`
5. **`vanguard`** (`gaming`) — 45° chamfered tactical HUD frames, monospace, laser glow

### Core Components (Tier 1):
1. **Button** (Variants, sizes, interactive states — `@base-ui/react/button`)
2. **Card** (6-slot compound component: `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`)
3. **Input** (Sizes, focus rings, disabled/invalid states — `@base-ui/react/input`)
4. **Badge / Dialog / EmptyState** *(upcoming; `EmptyState` integrates `@esvigy/react`)*

---

## 9. Development Roadmap

- [x] **Phase 1: Monorepo, Taxonomy & Interactive Visual Matrix**
  - Lock brand (`polycn` published on npm, repo under `github.com/nickfrostech/polycn`).
  - Establish Category vs. Style naming (`default`, `frosted`, `crystal`, `brutal`, `vanguard`).
  - Build canonical `registry/components/` templates and `registry/designs/` recipes for `Button`, `Card`, `Input`.
- [x] **Phase 2: Registry Compiler & Validator (`packages/generator`)**
  - Implement `validator.ts` (Policy 2.1 Option B fallback warnings) and `build.ts` emitting `dist/r/{style}/{component}.json`, `dist/r/index.json`, and `playground/src/generated/`.
  - Refactor `playground/` into a live **Components × Styles Visual Matrix** rendering directly from generated files.
- [ ] **Phase 3: Tier 1 Component Expansion**
  - Add `Badge`, `Dialog`, and `EmptyState` (with `@esvigy/react` illustrations) across all 5 styles.
- [ ] **Phase 4: Thin PolyCN CLI (`packages/cli`)**
  - Build `polycn init`, `polycn add <component> [--style <style>]`, `polycn list`, and `polycn switch <style>` (with Git safety check & `.polycn/backup/`).
- [ ] **Phase 5: Showcase & Static Registry Site (`apps/web`)**
  - Deploy static `/r/{style}/{component}.json` registry + interactive multi-style showcase.
