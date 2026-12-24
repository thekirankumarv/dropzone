# Dropzone

Every app, site and tool I've built, in one place. Filter by type, then download, install or open it.

## Stack

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS 4
- Motion for animation, Lenis for smooth scroll

## Develop

```bash
pnpm install
pnpm dev
```

## Add a project

Add an entry to `src/projects.ts` and drop its icon and screenshots in `public/p/<slug>/`. A filter chip appears automatically for any new type. For an app on two platforms, set `alsoType` and `phoneShots` so it shows under both filters with both sets of screenshots. Android APK links are refreshed from each repo's latest GitHub release every hour.

## Scripts

| Command          | What it does                    |
| ---------------- | ------------------------------- |
| `pnpm dev`       | Start the dev server            |
| `pnpm build`     | Production build                |
| `pnpm lint`      | ESLint                          |
| `pnpm typecheck` | TypeScript                      |
| `pnpm format`    | Format everything with Prettier |

Pushes to `main` deploy to Vercel.
