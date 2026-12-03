import React from 'react';
import { render } from '@testing-library/react';
import { Canvas } from '@react-three/fiber';
import { DepthOfField } from '../DepthOfField';

describe('DepthOfField component', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <Canvas>
        <DepthOfField focusDistance={10} focalLength={50} bokehScale={2} />
      </Canvas>
    );
    expect(container).toBeInTheDocument();
  });
});
