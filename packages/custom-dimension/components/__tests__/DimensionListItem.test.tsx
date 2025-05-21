import { screen, waitFor } from '@testing-library/react';
import React, { act } from 'react';
import {
  CustomDimension,
  CustomDimensionType
} from '#/packages/custom-dimension/types/CustomDimension';
import { LOGICAL_OPERATOR } from '#/src/components/filters/filter/enums';
import { render } from '#/src/utils/test-utils/render';
import { CustomDimensionsListItem } from '../DimensionsListItem';

const mockCustomDimension: CustomDimension = {
  id: '1',
  workspaceId: '1',
  name: 'Test Dimension',
  description: 'Test Description',
  breakdownType: CustomDimensionType.GROUP_EXPRESSION,
  expressions: [
    {
      id: 'exp1',
      groupName: 'Group 1',
      rules: [
        {
          adAccountId: 'account1',
          operator: LOGICAL_OPERATOR.AND,
          conditions: [{ propertyName: 'campaign_name', operator: 'contains', value: 'test' }]
        }
      ]
    }
  ]
};

const mockOnEdit = jest.fn();
const mockOnRemove = jest.fn();
const mockOnDuplicate = jest.fn();

describe('CustomDimensionsListItem', () => {
  const renderComponent = () =>
    render(
      <CustomDimensionsListItem
        item={mockCustomDimension}
        onEdit={mockOnEdit}
        onRemove={mockOnRemove}
        onDuplicate={mockOnDuplicate}
      />
    );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render with complete props and show values properly when expanded', async () => {
    const { user } = renderComponent();

    // Check initial render
    expect(screen.getByText('Test Dimension')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();

    await act(async () => {
      // Expand the component
      await user.click(screen.getByRole('button', { name: /expand/i }));
    });

    await waitFor(() => {
      // Check expanded view
      expect(screen.getByText('Ad accounts')).toBeInTheDocument();
      expect(screen.getByText('Conditions')).toBeInTheDocument();
      expect(screen.getByText('Group 1')).toBeInTheDocument();
      expect(screen.getByText('Ad group contains test')).toBeInTheDocument();
    });
  });

  it('should call onEdit when Edit button is clicked', async () => {
    const { user } = renderComponent();

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /edit/i }));
    });

    expect(mockOnEdit).toHaveBeenCalledTimes(1);

    // Reset mock for the next test
    mockOnEdit.mockClear();

    await act(async () => {
      // Now expand the component
      await user.click(screen.getByRole('button', { name: /expand/i }));
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /edit/i }));
    });

    await waitFor(() => {
      expect(mockOnEdit).toHaveBeenCalledTimes(1);
    });
  });

  it('should call onEdit when clicking Edit in the dropdown', async () => {
    const { user } = renderComponent();

    await act(async () => {
      await user.click(screen.getByTestId('cd-action-btn'));
    });

    await act(async () => {
      await user.click(screen.getAllByText('Edit')[1]);
    });

    await waitFor(() => {
      expect(mockOnEdit).toHaveBeenCalledTimes(1);
    });
  });

  it('should call onEdit when clicking on details when component is expanded', async () => {
    const { user } = renderComponent();

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /expand/i }));
    });

    await act(async () => {
      await user.click(screen.getByText('Group 1'));
    });

    await waitFor(() => {
      expect(mockOnEdit).toHaveBeenCalledTimes(1);
      expect(mockOnEdit).toHaveBeenCalledWith({ referenceValue: 'Group 1' });
    });
  });

  it('should call onDuplicate when clicking on the Duplicate button in dropdown', async () => {
    const { user } = renderComponent();

    await act(async () => {
      await user.click(screen.getByTestId('cd-action-btn'));
    });

    await act(async () => {
      await user.click(screen.getByText('Duplicate'));
    });

    await waitFor(() => {
      expect(mockOnDuplicate).toHaveBeenCalledTimes(1);
    });
  });

  it('should call onRemove when clicking on the Remove button in dropdown', async () => {
    const { user } = renderComponent();

    await act(async () => {
      await user.click(screen.getByTestId('cd-action-btn'));
    });

    await act(async () => {
      await user.click(screen.getByText('Remove'));
    });

    await waitFor(() => {
      expect(mockOnRemove).toHaveBeenCalledTimes(1);
    });
  });
});
