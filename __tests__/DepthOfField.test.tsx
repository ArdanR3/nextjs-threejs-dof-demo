import { render } from '@testing-library/react';
import DepthOfField from '../components/DepthOfField';
import '@testing-library/jest-dom';

test('DepthOfField renders without crashing', () => {
  const { container } = render(<DepthOfField />);
  expect(container).toBeTruthy();
});
