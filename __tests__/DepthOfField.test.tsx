import { render } from '@testing-library/react';
import { DepthOfField } from '@/components/DepthOfField';
import { Canvas } from '@react-three/fiber';

/**
 * Simple smoke test that the DepthOfField component mounts without throwing.
 */
test('DepthOfField renders inside Canvas', () => {
  const { container } = render(
    <Canvas>
      <DepthOfField focus={0.5} bokehScale={2} />
    </Canvas>
  );
  // The Canvas creates a <canvas> element in the DOM
  const canvas = container.querySelector('canvas');
  expect(canvas).toBeInTheDocument();
});
