import { render, screen } from '@testing-library/react';
import React from 'react';
import { Formula, FormulaText } from '../Formula';

describe('Formula Component', () => {
  it('renders correctly', () => {
    const { container } = render(<Formula>Test Formula</Formula>);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('applies the correct class names', () => {
    const { container } = render(<Formula className='custom-class'>Test Formula</Formula>);
    expect(container.firstChild).toHaveClass(
      'block bg-accent-8/[.05] rounded border border-accent-7/20 px-1.5 py-1 mt-1 max-w-full custom-class'
    );
  });

  it('passes children correctly to FormulaText', () => {
    render(<Formula>Test Formula</Formula>);
    expect(screen.getByText('Test Formula')).toBeInTheDocument();
  });
});

describe('FormulaText Component', () => {
  it('renders correctly', () => {
    const { container } = render(<FormulaText>Test FormulaText</FormulaText>);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('applies the correct class names', () => {
    const { container } = render(
      <FormulaText className='custom-class'>Test FormulaText</FormulaText>
    );
    expect(container.firstChild).toHaveClass(
      'font-mono text-xs text-accent-8 max-w-full whitespace-break-spaces custom-class'
    );
  });
});
