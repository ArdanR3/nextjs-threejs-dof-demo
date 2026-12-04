import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import DepthOfField from '../src/components/DepthOfField';

describe('DepthOfField component', () => {
  it('renders without crashing', () => {
    const { container } = render(<DepthOfField />);
    expect(container).toBeInTheDocument();
  });
});
