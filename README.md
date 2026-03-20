# Vue 3 Interactive Showcase

An interactive demo application exploring Vue 3's most powerful features through live examples. Each section pairs a working demo with its source code.

## Tech Stack

- **Vue 3** — Composition API, reactivity, slots, directives, transitions
- **Vite+** — Unified toolchain (Vite, Rolldown, Vitest, Oxlint, Oxfmt)
- **Tailwind CSS v4** — Utility-first styling
- **Pinia** — State management
- **VueUse** — Composition utilities
- **Vue Router** — Client-side routing with smooth scroll
- **TypeScript** — Full type safety

## Demos

| Section | What it covers |
|---|---|
| **Reactivity Playground** | `ref`, `computed`, `watch`, reactive state |
| **Component Composition** | Slots, props, emit patterns |
| **Animations & Transitions** | Vue transition system, `@vueuse/motion` |
| **Async State** | Data fetching, loading/error states, Pinia store |
| **Directives Showcase** | Custom directives (`v-highlight`, `v-tooltip`, `v-intersect`) |
| **Composables Lab** | Custom composables (`useMousePosition`), VueUse integration |

## Getting Started

```sh
# Install dependencies
vp install

# Start dev server
vp dev

# Type-check, lint & build for production
vp check
vp build

# Preview production build
vp preview
```

> Requires Node.js `^20.19.0 || >=22.12.0` and [Vite+](https://vite.dev/) (`vp`) installed globally.

## Project Structure

```
src/
├── views/           # Route views
├── components/      # Demo sections & UI components
├── composables/     # Custom composition functions
├── directives/      # Custom Vue directives
├── stores/          # Pinia stores
├── assets/          # Global styles
├── router/          # Vue Router config
└── main.ts          # App entry point
```

## IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) extension.
