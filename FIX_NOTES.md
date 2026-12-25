# Runtime fix notes

## Three.js star particle geometry

Updated `components/main/star-background.tsx` to generate 5,001 coordinate values (1,667 complete XYZ vertices) instead of 5,000. Three.js `Points` requires complete x/y/z triples; the old array length left an incomplete final vertex and caused `BufferGeometry.computeBoundingSphere()` to calculate a NaN radius. The generated data is also checked in complete XYZ triples, and any triple containing a non-finite value is discarded before rendering. The already-typed `Float32Array` is passed directly to Drei `Points` without an unnecessary second copy.

## Verification limitation

The source and archive were checked locally. Dependency installation and a Next.js browser/build run could not be performed in this environment because the npm registry was unreachable.


## Resume integration and portfolio content

- Added academic history and results exactly as listed in the supplied resume: Intermediate 89.6% (2025) and Class X 96.1% (2023), plus the current B.Tech CSE programme at NSRIT (affiliated to JNTU-GV).
- Added the AI Resume Builder as in development and retained Cyber Shield as a planned concept. The Smart Expense Tracker and AI Hand Motion Playground descriptions avoid implying an independent code audit.
- Added the supplied GitHub, LinkedIn, LeetCode, HackerRank and CodeChef URLs, plus email and telephone contact actions.
- Expanded the Skills section with grouped local PNG icons, areas of interest, computer science foundations, soft skills and languages. New icon art is stored in `public/skills/`; the skills UI does not depend on third-party image hosts.
- Added dedicated Education and Profiles sections and updated in-page navigation.

## Build verification note

Node.js v22.16.0 is present. Package installation, lint and build could not run because Corepack could not reach the npm registry to retrieve the pinned pnpm 9.15.4 package manager.
