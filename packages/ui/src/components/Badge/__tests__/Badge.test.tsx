import { render } from '@testing-library/react';
import { Badge } from '../Badge';

describe('Badge Component', () => {
  it('renders without crashing', () => {
    const { container } = render(<Badge />);
    expect(container.firstChild).toBeTruthy();
  });

  it('renders with default props', () => {
    const { getByTestId } = render(<Badge data-testid='badge' />);
    expect(getByTestId('badge')).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    const { getByTestId } = render(<Badge className='custom-class' data-testid='badge' />);
    expect(getByTestId('badge')).toHaveClass('custom-class');
  });

  it("changes shape based on 'type' prop", () => {
    const { getByTestId } = render(<Badge type='rounded' data-testid='badge' />);
    expect(getByTestId('badge')).toHaveClass('rounded-full');
  });

  ['sm', 'base'].forEach((size) => {
    it(`changes size based on 'size' prop (${size})`, () => {
      const { getByTestId } = render(<Badge size={size} data-testid='badge' />);
      expect(getByTestId('badge')).toHaveClass(size === 'sm' ? 'text-[0.6rem]' : 'text-xs');
    });
  });
});
