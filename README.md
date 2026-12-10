# Next.js Three.js Depth‑of‑Field Demo

A starter template that combines **Next.js (TypeScript)** with **Three.js** and demonstrates a realistic depth‑of‑field (DoF) post‑processing effect.

## Demo
![DoF Demo](https://i.imgur.com/placeholder.gif)

## Getting Started
```bash
npm install
npm run dev
```

## Usage Example
```tsx
import { Canvas } from '@react-three/fiber';
import DepthOfField from './src/components/DepthOfField';

export default function Page() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      {/* Your scene objects */}
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="royalblue" />
      </mesh>
      <DepthOfField focusDistance={0.02} focalLength={0.1} bokehScale={2} />
    </Canvas>
  );
}
```

## Testing
Run the unit tests with:
```bash
npm run test
```
The test suite now includes a basic render test for the `DepthOfField` component.

## License
MIT