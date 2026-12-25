# Projects TypeScript fix

This patch keeps project icon values serializable across the Next.js Server/Client Component boundary.

- `components/main/projects.tsx` stores icon keys (`brain`, `wallet`, `file`, `shield`) and types the project list as `ProjectCardProps[]`.
- `components/sub/project-card.tsx` exports `ProjectCardProps` and resolves those keys to `react-icons` components inside the Client Component.

## Apply the patch

Extract the patch ZIP into the `space-portfolio-main` project root and allow it to overwrite the two files under `components/`. Do not copy `projects.tsx` to the Downloads folder or open it as a standalone file.

Open the project root (the folder containing `package.json` and `tsconfig.json`) in VS Code. Then restart the TypeScript server (`Ctrl+Shift+P` -> `TypeScript: Restart TS Server`) and restart the dev server (`pnpm dev`).
