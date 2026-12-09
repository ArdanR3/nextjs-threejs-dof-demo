# Next.js Three.js Depth‑of‑Field Demo

A starter project that showcases a depth‑of‑field post‑process effect using Three.js in a Next.js (TypeScript) environment.

## Running the Demo
```bash
npm install
npm run dev
```
Visit `http://localhost:3000`.

## Testing
This repository now includes unit tests for the `DepthOfField` component.
```bash
npm run test
```
The test suite uses **Jest** and **React Testing Library**.

## Project Structure
- `src/components/DepthOfField.tsx` – component that sets up the renderer, scene, and DoF pass.
- `src/components/__tests__/DepthOfField.test.tsx` – unit tests.

## License
MIT