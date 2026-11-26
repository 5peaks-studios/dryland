# Agent instructions

- Use `PROJECT.md` for current project state and decisions. Use `rg` and targeted reads for task details. Skip generated output, lockfiles, and old chat unless relevant.
- Start at `src/main.ts` for browser startup or `src/scene.ts` for Three.js. Reuse the animation loop and dispose owned resources and listeners.
- Work from the user's request and the accepted decisions in `PROJECT.md`. Ask when an unresolved game choice blocks the task. Use reversible defaults for routine implementation details.
- Run `npm run check` for TypeScript edits. Run `npm run build` when the change affects browser startup, dependencies, or bundling. Report the outcome of the checks you actually ran.
- Update `PROJECT.md` when the milestone, an accepted decision, or the next step changes. Replace stale bullets. Record durable workflow lessons here once and keep run commands in `README.md`.
