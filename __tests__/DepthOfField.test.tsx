import React from 'react';
import { render, screen } from '@testing-library/react';
import DepthOfField from '../components/DepthOfField';

describe('DepthOfField component', () => {
  test('renders canvas element', () => {
    render(<DepthOfField />);
    const canvas = screen.getByTestId('dof-canvas');
    expect(canvas).toBeInTheDocument();
  });

  test('initializes Three.js renderer without errors', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    render(<DepthOfField />);
    expect(consoleSpy).not.toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
