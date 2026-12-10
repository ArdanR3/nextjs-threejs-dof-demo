import { render } from '@testing-library/react';
import { Canvas } from '@react-three/fiber';
import DepthOfField from '../src/components/DepthOfField';

/**
 * Simple sanity test that ensures the DepthOfField component mounts without errors.
 */
test('DepthOfField renders inside Canvas', () => {
  const { container } = render(
    <Canvas>
      <DepthOfField focusDistance={0.02} focalLength={0.1} bokehScale={2} />
    </Canvas>
  );
  // The component renders a <EffectComposer> internally; we just verify the DOM exists.
  expect(container.querySelector('canvas')).toBeInTheDocument();
});
