import { render, screen } from '@testing-library/react';
import React from 'react';
import { Formula, FormulaText } from '../Formula';

describe('Formula Component', () => {
  it('renders correctly', () => {
    const { container } = render(<Formula>Test Formula</Formula>);
    expect(container.firstChild).toBeInTheDocument();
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
});
