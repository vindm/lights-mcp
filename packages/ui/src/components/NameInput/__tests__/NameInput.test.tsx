import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { NameInput } from '..';

jest.useFakeTimers();

describe('NameInput', () => {
  it('renders correctly with placeholder', () => {
    render(<NameInput placeholder='Enter name' />);
    const input = screen.getByPlaceholderText('Enter name') as HTMLInputElement;
    expect(input).toBeInTheDocument();
    expect(input.value).toBe('');
  });

  it('renders with initial value', () => {
    render(<NameInput value='Test Name' />);
    const input = screen.getByDisplayValue('Test Name');
    expect(input).toBeInTheDocument();
  });

  it('calls onChange after debounce when value changes', async () => {
    const handleChange = jest.fn();
    render(<NameInput value='Init' onChange={handleChange} />);
    const input = screen.getByDisplayValue('Init') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'Updated' } });

    expect(input.value).toBe('Updated');
    expect(handleChange).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(500);
    });

    await waitFor(() => {
      expect(handleChange).toHaveBeenCalledWith('Updated');
    });
  });

  it('updates value when initialValue changes and not editing', () => {
    const { rerender } = render(<NameInput value='Old' />);
    const input = screen.getByDisplayValue('Old') as HTMLInputElement;

    rerender(<NameInput value='New' />);
    expect(input.value).toBe('New');
  });

  it('does not override value while editing', () => {
    const { rerender } = render(<NameInput value='Initial' />);
    const input = screen.getByDisplayValue('Initial') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'Typing...' } });

    rerender(<NameInput value='ChangedExternally' />);
    expect(input.value).toBe('Typing...');
  });

  it('does not call onChange if unchanged', () => {
    const onChange = jest.fn();
    const { rerender } = render(<NameInput value='Same' onChange={onChange} />);
    rerender(<NameInput value='Same' onChange={onChange} />);
    act(() => {
      jest.advanceTimersByTime(500);
    });
    expect(onChange).not.toHaveBeenCalled();
  });
});
