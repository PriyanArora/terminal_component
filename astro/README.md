# PortfolioTerminal — Astro + React drop-in

A self-contained interactive terminal component for your portfolio.
Same shell, sl train, vim viewer, and Tweaks panel as the prototype —
just packaged for an Astro + React site.

## What you get

```
src/components/PortfolioTerminal/
├── PortfolioTerminal.jsx     ← the main React component (default export)
├── Terminal.jsx              ← terminal chrome + bash syntax + sl + vim
├── Tweaks.jsx                ← optional Tweaks side-panel
├── data.js                   ← virtual filesystem + ASCII art + palettes
└── portfolio-terminal.css    ← all styles (scoped via .pt- prefix)

src/pages/terminal.astro       ← example page that mounts the component
```

## Install

1. Make sure your Astro project has the React integration:

   ```sh
   npx astro add react
   ```

2. Copy `src/components/PortfolioTerminal/` and `src/pages/terminal.astro`
   from this folder into your Astro project (same paths).

3. (Optional) Load JetBrains Mono — the terminal expects a monospace font.
   Either add this to your global `<head>` or the page's frontmatter:

   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com" />
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
   <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
   ```

## Use it on any page

```astro
---
import PortfolioTerminal from '../components/PortfolioTerminal/PortfolioTerminal.jsx';
---
<html>
  <head>
    <title>priyan@portfolio — bash</title>
  </head>
  <body>
    <PortfolioTerminal client:load />
  </body>
</html>
```

`client:load` is required — the component is interactive and
has to hydrate on the client.

## Tweaks panel

The Tweaks panel only opens when it receives the `__activate_edit_mode`
postMessage from a parent frame (the same mechanism the prototype host
uses). In a normal Astro site it stays hidden — you don't need to do
anything to remove it. If you want it always-on for testing, pass
`<PortfolioTerminal client:load alwaysShowTweaks />`.

## Editing your projects

`data.js` holds the virtual filesystem — every entry under `work/`,
plus `cv.md`, `contact.md`, and the root `README.md`. Edit that one
file to change the content the visitor sees.
