import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('deploys to the selected environment', () => {
  render(<App />);
  fireEvent.change(screen.getByTestId('environment-select'), { target: { value: 'Production' } });
  fireEvent.click(screen.getByTestId('deploy-button'));
  expect(screen.getByTestId('deploy-status')).toHaveTextContent('Deploy request sent to Production.');
});
