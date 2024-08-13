import { render, screen } from '@testing-library/react';
import { ErrorMessage } from '../ErrorMessage';

describe('ErrorMessage Component', () => {
  it('renders correctly with default props', () => {
    render(<ErrorMessage />);
    expect(screen.getByTestId('error-message-icon')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(
      screen.getByText("Please try to refresh the page. We're working on that problem.")
    ).toBeInTheDocument();
  });

  it('renders correctly with custom props', () => {
    const customTitle = 'Custom Error Title';
    const customMessage = 'Custom error message.';
    const customClassName = 'custom-class';
    const { container } = render(
      <ErrorMessage title={customTitle} message={customMessage} className={customClassName} />
    );
    expect(screen.getByText(customTitle)).toBeInTheDocument();
    expect(screen.getByText(customMessage)).toBeInTheDocument();
    expect(container.firstChild).toHaveClass(customClassName);
  });

  it('applies motion props correctly', () => {
    const { container } = render(
      <ErrorMessage initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} />
    );
    expect(container.firstChild).toHaveStyle('opacity: 0.5');
  });
});
