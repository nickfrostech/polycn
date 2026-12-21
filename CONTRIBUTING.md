# Contributing a Design Style to PolyCN

PolyCN is designed so developers can contribute complete, swappable design styles without touching component behavior, accessibility, or Base UI primitives.

Because users can run `pnpm dlx polycn switch <your-style>` on any existing app, **every style must implement 100% of PolyCN's 68 components** and pass strict recipe validation.

---

## Quickstart

### 1. Fork, Clone & Scaffold Your Style

Fork `https://github.com/nickfrostech/polycn`, clone your fork, install dependencies, and run the interactive scaffolder:

```bash
pnpm install
pnpm style:new
```

The interactive wizard asks for your **style slug**, **display name**, **category** (from a numbered list), **GitHub handle**, and **description**—re-prompting cleanly if a name is already taken or invalid.

*(Or pass flags directly in one line: `pnpm style:new <your-style-slug> --label="<Your Style Name>" --category=<category> --author="@<your-github>"`.)*

This creates `registry/designs/<your-style-slug>/` with `tokens.ts` and all 68 starter recipe files copied and renamed from `default/`.

### 2. Register Your Style

1. Add `"<slug>"` to `DESIGN_STYLES` in `registry/types.ts`.
2. Export your tokens and recipes in `registry/index.ts`.

### 3. Preview Live in `/studio` (Fast Single-Style Mode)

Launch the dev-only Style Studio for **only your style**. It compiles just your 68 components (<1s), watches `registry/designs/<your-style-slug>/` on save, and lets you toggle Dark/Light, Color palettes, Radius (`S/M/L`), and a side-by-side comparison against `default`:

```bash
pnpm dev:style <your-style-slug>
# Or run `pnpm dev:style` with no arguments to pick interactively
```

### 4. Customize Tokens & Component Recipes

Edit `registry/designs/<slug>/tokens.ts` and the 68 component files in `registry/designs/<slug>/`.

#### Style Quality Guidelines

- **100% Component & Slot Parity:** Every required slot and variant in each component's `schema.ts` must be present.
- **Light & Dark Mode:** Support both `:root` (light) and `.dark` (dark) with legible foreground/background contrast across all 5 color palettes (`zinc`, `violet`, `emerald`, `amber`, `rose`).
- **Tailwind CSS v4 Syntax:** Always use bracketed data-attribute selectors (`data-[open]:`, `data-[checked]:`, `data-[active]:`, `data-[state=open]:`) rather than unbracketed shorthands.
- **Selective Restraint:** Keep heavy visual signatures (offset shadows, chamfers, heavy blur) on primary surfaces (`Card`, `Button`, `Dialog`, `Input`, `Tabs`) and keep small/dense elements crisp and readable.
- **Theme Tokens First:** Use `var(--primary)`, `var(--background)`, `var(--card)`, `var(--border)`, and `var(--foreground)` so your style automatically responds to PolyCN's color palette switcher.

### 5. Validate, Build & Test

```bash
# Validate all 68 components and required slots
pnpm run validate:styles

# Compile static JSON (dist/r/<slug>/*.json, dist/r/styles.json) and playground TSX
pnpm run build:registry

# Verify TypeScript, lint, and smoke tests
pnpm run build:playground
pnpm run test
```

### 6. Open a Pull Request

Include:
- Style name, category, and a 1-sentence visual description
- Light & dark screenshots of `/studio` or `/examples` in your style
- Output of `pnpm run validate:styles` showing `68/68 components` passing

---

## Workspace Command Reference

| Command | What It Does |
| :--- | :--- |
| `pnpm style:new` | Interactive wizard to scaffold a new community style (`registry/designs/<slug>/`) |
| `pnpm dev:style <slug>` | Fast single-style compiler + file watcher + dev-only `/studio` workbench |
| `pnpm validate:styles` | Validates all styles implement 68/68 components and required slots |
| `pnpm build:registry` | Compiles all styles into `dist/r/` static JSON + `playground/src/generated/` |
| `pnpm build:registry -- --style=<slug>` | Fast-compiles only `<slug>` (68 files) without touching other styles |
| `pnpm dev:playground` | Starts the full PolyCN website (`/`, `/docs`, `/components`, `/examples`) |
| `pnpm build:playground` | Type-checks and builds the production website bundle |
| `pnpm build:cli` | Compiles the `polycn` CLI (`packages/cli`) |
| `pnpm build:all` | Rebuilds the full registry + production playground |
| `pnpm lint` | Runs `oxlint` across `playground/` |
| `pnpm test` | Runs the Vitest + React Testing Library smoke test suite |
