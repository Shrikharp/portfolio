import { render, screen, within } from '@testing-library/react';
import App from './App';

test('renders the portfolio navigation and home content', () => {
  render(<App />);

  const navigation = screen.getByRole('navigation', { name: /main navigation/i });

  expect(within(navigation).getByRole('link', { name: /home/i })).toBeInTheDocument();
  expect(within(navigation).getByRole('link', { name: /projects/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /shrikhar/i })).toBeInTheDocument();
});
