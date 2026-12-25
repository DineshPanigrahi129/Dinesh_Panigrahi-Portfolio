# Portfolio redesign notes

This update applies the requested red-and-black visual direction while keeping the Goku wallpaper as a colour reference only; the character artwork is not included in the site.

## Visual and interaction updates

- Added the supplied portrait at `public/profile/dinesh-panigrahi.webp` and placed it in the Hero profile panel.
- Reworked the accent palette to black, charcoal, crimson and muted red highlights.
- Rebalanced Skills into compact, consistent icon tiles with a restrained inner red glow and hover glint.
- Added one-time viewport reveal animations. Each reveal includes a brief, translucent red light sweep; reduced-motion settings are respected.
- Made project summaries interactive. Select a project card to reveal its description and technology stack.
- Added the supplied Smart Expense Tracker GitHub repository link to its expanded project details:
  `https://github.com/DineshPanigrahi129/Dinesh_Panigrahi`
- Preserved the project status labels for work in development and planned concepts.

## Run locally on Windows

The project uses PNPM 10.14.0 and requires Node.js 20.9.0 or newer.

```powershell
node -v
npm install -g pnpm@10.14.0
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000.
