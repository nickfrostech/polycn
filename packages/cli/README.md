<div align="center">
  <a href="https://polycn.vercel.app">
    <img src="https://polycn.vercel.app/logo.png" alt="PolyCN Logo" width="84" height="84" />
  </a>

  <h1>polycn</h1>

  <p>
    <strong>One Base UI component contract. Different design styles.</strong><br />
    Zero-dependency CLI to install and hot-swap 68 shadcn-compatible UI components across Minimal, Glassmorphism, Neobrutalism, Gamified &amp; community styles.
  </p>

  <p>
    <a href="https://www.npmjs.com/package/polycn">
      <img src="https://img.shields.io/npm/v/polycn?style=flat-square&color=18181b&label=npm" alt="npm version" />
    </a>
    <a href="https://www.npmjs.com/package/polycn">
      <img src="https://img.shields.io/npm/dm/polycn?style=flat-square&color=18181b&label=downloads" alt="npm downloads" />
    </a>
    <a href="https://polycn.vercel.app/components">
      <img src="https://img.shields.io/badge/components-68%20%C3%97%205%2B%20styles-18181b?style=flat-square" alt="68 components x 5+ styles" />
    </a>
    <a href="https://base-ui.com">
      <img src="https://img.shields.io/badge/primitives-Base%20UI-18181b?style=flat-square" alt="Base UI" />
    </a>
    <a href="https://tailwindcss.com">
      <img src="https://img.shields.io/badge/styling-Tailwind%20CSS%20v4-18181b?style=flat-square" alt="Tailwind CSS v4" />
    </a>
    <a href="https://nodejs.org">
      <img src="https://img.shields.io/badge/node-%3E%3D18-18181b?style=flat-square" alt="Node >= 18" />
    </a>
    <a href="https://github.com/nickfrostech/polycn">
      <img src="https://img.shields.io/badge/license-MIT-18181b?style=flat-square" alt="MIT License" />
    </a>
  </p>

  <p>
    <a href="https://polycn.vercel.app"><strong>Website</strong></a> ·
    <a href="https://polycn.vercel.app/docs">Docs</a> ·
    <a href="https://polycn.vercel.app/components">Components</a> ·
    <a href="https://polycn.vercel.app/examples">Examples</a> ·
    <a href="https://github.com/nickfrostech/polycn">GitHub</a>
  </p>
</div>

---

## Quick Start

```bash
# 1. Initialize PolyCN in your project and pick an aesthetic
pnpm dlx polycn init --style brutal

# 2. Install components on demand (resolves transitive dependencies automatically)
pnpm dlx polycn add button card dialog input-group

# 3. Hot-swap your entire app to another style without changing any imports
pnpm dlx polycn switch crystal
```

*(Works with `pnpm dlx`, `npx`, `bunx`, or global install via `pnpm add -g polycn`.)*

---

## Commands

| Command | Description |
| :--- | :--- |
| `polycn init` | Creates `polycn.json` and registers `@polycn` in `components.json` |
| `polycn add <components...>` | Installs one or more components in your active style (or `--style <style>`) |
| `polycn switch <style>` | Re-installs every installed component in a new style and updates `polycn.json` |
| `polycn list` | Lists all 68 available components and marks installed ones |

### Common Flags

```bash
# Override style for a single component
pnpm dlx polycn add badge --style vanguard

# Overwrite existing component files without prompting
pnpm dlx polycn add button --overwrite --yes

# Preview changes without writing files
pnpm dlx polycn switch frosted --dry-run

# Point to a custom or self-hosted registry
pnpm dlx polycn init --registry https://your-domain.com/r
```

---

## Design Styles

Every component keeps identical React props, slots, and `@base-ui/react` accessibility semantics across every style:

| Style ID | Category | Visual Direction |
| :--- | :--- | :--- |
| `default` | `minimal` | Clean, refined Base UI + shadcn/ui baseline |
| `frosted` | `glass` | Matte translucent frosted blur with soft diffused edges |
| `crystal` | `glass` | Clear specular glassmorphism with crisp rim highlights |
| `brutal` | `brutalist` | Bold 2px borders, selective hard offset shadows, configurable radius |
| `vanguard` | `gaming` | 45° chamfered tactical HUD frames, monospace accents, laser glow |

---

## Using Directly with `shadcn` CLI

PolyCN emits standard shadcn v3 static JSON, so you can also install directly via the `@polycn` namespace in `components.json`:

```json
{
  "registries": {
    "@polycn": "https://polycn.vercel.app/r/{name}.json"
  }
}
```

```bash
pnpm dlx shadcn@latest add @polycn/brutal/button
pnpm dlx shadcn@latest add @polycn/vanguard/dialog
```

---

## Companion Illustrations

Pair PolyCN's `<Empty />` and onboarding surfaces with [**Esvigy**](https://esvigy.vercel.app) (`@esvigy/react`) using `color="var(--primary)"` and `secondaryColor="var(--muted)"` so illustrations automatically adapt to your PolyCN theme and dark mode.

---

## Links

- **Website:** https://polycn.vercel.app
- **Docs:** https://polycn.vercel.app/docs
- **Components:** https://polycn.vercel.app/components
- **Examples:** https://polycn.vercel.app/examples
- **GitHub:** https://github.com/nickfrostech/polycn
- **Contribute a Style:** https://polycn.vercel.app/docs/contributing
- **License:** MIT © [Nick Frost](https://github.com/nickfrostech)
