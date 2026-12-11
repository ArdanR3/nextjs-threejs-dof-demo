import React from 'react';
import { render, screen } from '@testing-library/react';
import DepthOfField from './DepthOfField';

test('renders DepthOfField component without crashing', () => {
  render(<DepthOfField />);
  const canvas = screen.getByTestId('dof-canvas');
  expect(canvas).toBeInTheDocument();
});
