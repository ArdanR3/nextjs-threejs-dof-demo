import { render, screen } from '@testing-library/react';
import DepthOfField from '../components/DepthOfField';

describe('DepthOfField component', () => {
  it('renders without crashing', () => {
    render(<DepthOfField />);
    const canvas = screen.getByTestId('dof-canvas');
    expect(canvas).toBeInTheDocument();
  });
});
