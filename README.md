# Next.js + Three.js Depth‑of‑Field Demo

This repository showcases a ready‑to‑use depth‑of‑field post‑processing effect in a Next.js (TypeScript) + Three.js project.

## Running the demo

```bash
npm install
npm run dev
```

Open http://localhost:3000 to see the effect.

## Testing

The project uses Jest and React Testing Library.

```bash
npm run test
```

The test suite includes `DepthOfField.test.tsx` which verifies that the component mounts and renders a canvas with `data-testid="dof-canvas"`.
