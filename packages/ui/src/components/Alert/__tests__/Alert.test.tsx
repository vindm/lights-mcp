import { render } from '@testing-library/react';
import React from 'react';
import { Alert } from '../Alert';

describe('Alert', () => {
  it('renders with default props', () => {
    const { getByText } = render(<Alert>Test Alert</Alert>);
    expect(getByText('Test Alert')).toBeInTheDocument();
  });

  it('renders with custom props', () => {
    const CustomSymbol = () => <div>Custom Symbol</div>;
    const { getByText } = render(
      <Alert size='lg' color='neutral' weight='outline' symbol={CustomSymbol}>
        Custom Props Alert
      </Alert>
    );
    expect(getByText('Custom Props Alert')).toBeInTheDocument();
    expect(getByText('Custom Symbol')).toBeInTheDocument();
  });

  it('merges className correctly', () => {
    const { container } = render(<Alert className='custom-class'>Test Alert</Alert>);
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('renders custom symbol correctly', () => {
    const CustomSymbol = () => <div>Custom Symbol</div>;
    const { getByText } = render(<Alert symbol={CustomSymbol}>Test Alert</Alert>);
    expect(getByText('Custom Symbol')).toBeInTheDocument();
  });

  it('renders children correctly', () => {
    const { getByText } = render(<Alert>Test Alert</Alert>);
    expect(getByText('Test Alert')).toBeInTheDocument();
  });
});
