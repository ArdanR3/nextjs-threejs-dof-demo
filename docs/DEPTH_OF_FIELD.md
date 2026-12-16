# DepthOfField Component

The `DepthOfField` component is a thin wrapper around the `@react-three/postprocessing` `DepthOfFieldEffect`. It provides sensible defaults for quick prototyping while exposing the most useful props.

## Props

| Prop          | Type   | Default | Description |
|---------------|--------|---------|-------------|
| `focusDistance` | `number` | `0.02` | Distance from the camera where objects appear in focus. |
| `focalLength`   | `number` | `0.05` | Controls the strength of the blur. |
| `bokehScale`    | `number` | `1`    | Multiplier for the bokeh size. |
| `height`        | `number` | `480`  | Render target height for the effect. |

## Usage Example

```tsx
import { Canvas } from '@react-three/fiber';
import { DepthOfField } from '@/components/DepthOfField';

export default function Scene() {
  return (
    <Canvas>
      {/* ...your 3D objects... */}
      <DepthOfField focusDistance={0.03} focalLength={0.07} bokehScale={2} />
    </Canvas>
  );
}
```

## Testing

The repository now includes Jest + React Testing Library tests located in `__tests__/DepthOfField.test.tsx`. Run them with:

```bash
npm test
```

These tests verify that the component mounts correctly and reacts to prop changes without throwing errors.
