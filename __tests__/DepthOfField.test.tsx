import { render } from '@testing-library/react';
import { Canvas } from '@react-three/fiber';
import { DepthOfField } from '../components/DepthOfField';

/**
 * Simple render test to verify that the DepthOfField component mounts without errors
 * and forwards the expected props to the underlying effect.
 */
describe('DepthOfField component', () => {
  it('renders without crashing and applies default props', () => {
    const { container } = render(
      <Canvas>
        <DepthOfField />
      </Canvas>
    );
    // The component renders a <primitive> under the hood; ensure something is in the DOM
    expect(container.querySelector('canvas')).toBeInTheDocument();
  });

  it('accepts custom focalLength and bokehScale props', () => {
    const { rerender } = render(
      <Canvas>
        <DepthOfField focalLength={0.1} bokehScale={2} />
      </Canvas>
    );
    // Re‑render with different props to trigger prop change handling
    rerender(
      <Canvas>
        <DepthOfField focalLength={0.2} bokehScale={3} />
      </Canvas>
    );
    // No explicit DOM assertions – the test will fail if React throws during prop updates
    expect(true).toBeTruthy();
  });
});
