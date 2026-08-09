import { render, screen } from '@testing-library/react';
import App from './App';

test('renders joining letter generator', () => {
  render(<App />);
  expect(screen.getByText(/fill the details, preview the letter/i)).toBeInTheDocument();
  expect(screen.getByDisplayValue('Farha Shaheen')).toBeInTheDocument();
  expect(screen.getAllByText('GOPAL CONSTRUCTION').length).toBeGreaterThan(0);
});
