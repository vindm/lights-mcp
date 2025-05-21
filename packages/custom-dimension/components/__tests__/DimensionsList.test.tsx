import { screen } from '@testing-library/react';
import React, { act } from 'react';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { render } from '../../../../src/utils/test-utils/render';
import { CustomDimensionsList } from '../DimensionsList';

// Mock the child components
jest.mock('../DeleteDimensionModal', () => ({
  DeleteDimensionModal: ({ item, onClose }: any) => (
    <div data-testid='delete-modal'>
      Delete {item.name}
      <button onClick={onClose}>Close</button>
    </div>
  )
}));

jest.mock('../EditDimensionForm', () => ({
  EditDimensionForm: ({ value, onSuccess }: any) => (
    <div data-testid='edit-form'>
      Edit {value.name}
      <button onClick={onSuccess}>Save</button>
    </div>
  )
}));

jest.mock('../CreateDimensionForm', () => ({
  CreateDimensionForm: ({ value, onSuccess }: any) => (
    <div data-testid='create-form'>
      Create {value.name}
      <button onClick={onSuccess}>Create</button>
    </div>
  )
}));

jest.mock('../DimensionsListItem', () => ({
  CustomDimensionsListItem: ({ item, onEdit, onRemove, onDuplicate }: any) => (
    <div data-testid={`list-item-${item.name}`}>
      {item.name}
      <button onClick={() => onEdit()}>Edit</button>
      <button onClick={() => onRemove()}>Remove</button>
      <button onClick={() => onDuplicate()}>Duplicate</button>
    </div>
  )
}));

const mockDimensions: CustomDimension[] = [
  // @ts-expect-error mock data
  { name: 'Dimension 1', type: 'string' },
  // @ts-expect-error mock data
  { name: 'Dimension 2', type: 'number' }
];

describe('CustomDimensionsList', () => {
  it('should render correctly when there is data', () => {
    render(<CustomDimensionsList data={mockDimensions} />);

    expect(screen.getByTestId('list-item-Dimension 1')).toBeInTheDocument();
    expect(screen.getByTestId('list-item-Dimension 2')).toBeInTheDocument();
  });

  it('should show DeleteDimensionModal when deleteModal state is true', async () => {
    const { user } = render(<CustomDimensionsList data={mockDimensions} />);

    await act(async () => {
      await user.click(screen.getAllByText('Remove')[0]);
    });
    expect(screen.getByTestId('delete-modal')).toBeInTheDocument();
    expect(screen.getByText('Delete Dimension 1')).toBeInTheDocument();
  });

  it('should show EditDimensionForm modal when editModal state is true', async () => {
    const { user } = render(<CustomDimensionsList data={mockDimensions} />);

    await act(async () => {
      await user.click(screen.getAllByText('Edit')[0]);
    });
    expect(screen.getByTestId('edit-form')).toBeInTheDocument();
    expect(screen.getByText('Edit Dimension 1')).toBeInTheDocument();
  });

  it('should show CreateDimensionForm modal when duplicateModal state is true', async () => {
    const { user } = render(<CustomDimensionsList data={mockDimensions} />);

    await act(async () => {
      await user.click(screen.getAllByText('Duplicate')[0]);
    });
    expect(screen.getByTestId('create-form')).toBeInTheDocument();
    expect(screen.getByText('Create custom breakdown')).toBeInTheDocument();
  });
});
