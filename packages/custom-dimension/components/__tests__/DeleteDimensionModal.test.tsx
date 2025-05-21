import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { useDeleteCustomBreakdownMutation } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { DeleteDimensionModal } from '../DeleteDimensionModal';

// Mock the custom hook
jest.mock('../../queries/useCustomDimensionsQuery', () => ({
  useDeleteCustomBreakdownMutation: jest.fn()
}));

describe('DeleteDimensionModal', () => {
  // @ts-expect-error - Mocking the CustomDimension type
  const mockItem: CustomDimension = { id: '1', name: 'Test Dimension', workspaceId: '1' };
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders properly', () => {
    (useDeleteCustomBreakdownMutation as jest.Mock).mockReturnValue({
      isPending: false,
      mutateAsync: jest.fn()
    });

    render(<DeleteDimensionModal item={mockItem} onClose={mockOnClose} />);

    expect(screen.getByText('Delete custom breakdown')).toBeInTheDocument();
    expect(
      screen.getByText(`Are you sure you want to delete ${mockItem.name} dimension?`)
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
  });

  it('calls deleteHandler when Delete button is clicked', async () => {
    const mockMutateAsync = jest.fn().mockResolvedValue({});
    (useDeleteCustomBreakdownMutation as jest.Mock).mockReturnValue({
      isPending: false,
      mutateAsync: mockMutateAsync
    });

    render(<DeleteDimensionModal item={mockItem} onClose={mockOnClose} />);

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(mockItem);
      expect(mockOnClose).toHaveBeenCalled();
    });
  });

  it('shows "Delete..." when isPending is true', () => {
    (useDeleteCustomBreakdownMutation as jest.Mock).mockReturnValue({
      isPending: true,
      mutateAsync: jest.fn()
    });

    render(<DeleteDimensionModal item={mockItem} onClose={mockOnClose} />);

    expect(screen.getByRole('button', { name: 'Delete...' })).toBeInTheDocument();
  });

  it('calls onClose when Cancel button is clicked', () => {
    (useDeleteCustomBreakdownMutation as jest.Mock).mockReturnValue({
      isPending: false,
      mutateAsync: jest.fn()
    });

    render(<DeleteDimensionModal item={mockItem} onClose={mockOnClose} />);

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(mockOnClose).toHaveBeenCalled();
  });
});
