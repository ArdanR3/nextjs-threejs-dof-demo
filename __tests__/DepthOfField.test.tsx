import { render } from '@testing-library/react';
import DepthOfField from '@/components/DepthOfField';
import * as THREE from 'three';

jest.mock('three', () => {
  const original = jest.requireActual('three');
  return {
    ...original,
    EffectComposer: jest.fn().mockImplementation(() => ({
      addPass: jest.fn(),
      render: jest.fn(),
    })),
    RenderPass: jest.fn(),
    ShaderPass: jest.fn(),
  };
});

describe('DepthOfField component', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <DepthOfField focus={0.5} />
    );
    expect(container).toBeTruthy();
  });

  it('updates focus uniform when prop changes', () => {
    const { rerender } = render(
      <DepthOfField focus={0.2} />
    );
    // Re‑render with new prop
    rerender(<DepthOfField focus={0.8} />);
    // Since the component uses a Three.js ShaderPass, we assert that the mock's
    // uniform was set – this is a simplified check.
    const mockPass = (THREE.ShaderPass as jest.Mock).mock.results[0].value;
    expect(mockPass.uniforms['focus'].value).toBe(0.8);
  });
});
