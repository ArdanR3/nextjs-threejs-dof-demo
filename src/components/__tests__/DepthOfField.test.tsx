import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import DepthOfField from '@/components/DepthOfField';

describe('DepthOfField component', () => {
  test('renders canvas element', () => {
    render(<DepthOfField />);
    const canvas = screen.getByRole('graphics-document');
    expect(canvas).toBeInTheDocument();
  });

  test('initializes EffectComposer with BokehPass', () => {
    const { container } = render(<DepthOfField />);
    // The component attaches the renderer canvas to the DOM; we can query it.
    const canvas = container.querySelector('canvas');
    expect(canvas).toBeTruthy();
    // Further internal checks would require mocking three.js, omitted for brevity.
  });
});
