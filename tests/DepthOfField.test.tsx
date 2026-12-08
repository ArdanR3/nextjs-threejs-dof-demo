import { render, screen } from '@testing-library/react';
import DepthOfField from '../src/components/DepthOfField';

describe('DepthOfField component', () => {
  it('renders a canvas element', () => {
    render(<DepthOfField />);
    const canvas = screen.getByRole('img', { name: /depth of field canvas/i });
    expect(canvas).toBeInTheDocument();
  });
});