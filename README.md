# Next.js + Three.js Depth of Field Demo

A minimal Next.js (TypeScript) starter that demonstrates a depth‑of‑field post‑processing effect using Three.js.

## Features

- Ready‑to‑run Next.js app with Three.js integration.
- Depth of Field effect implemented with `EffectComposer`.
- Example scene with rotating cube.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to see the effect.

## Running Tests

The repository now includes Jest + React Testing Library tests for the `DepthOfField` component.

```bash
npm run test
```

## Project Structure

```
src/
  components/DepthOfField.tsx   # Post‑processing component
  pages/index.tsx               # Demo page
__tests__/DepthOfField.test.tsx # Unit tests
```

## Contributing

Feel free to open issues or submit PRs to improve the demo or add more post‑processing effects.
