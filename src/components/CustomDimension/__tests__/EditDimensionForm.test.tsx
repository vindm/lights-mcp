import { ByRoleMatcher, ByRoleOptions, screen, waitFor } from '@testing-library/react';
import React, { act } from 'react';

import { useAnalytics } from '#/packages/analytics';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import {
  useCustomBreakdownQuery,
  useUpdateCustomBreakdownMutation
} from '#/src/components/CustomDimension/useCustomDimensionsQuery';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '#/src/components/filters/filter/enums';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import {
  CustomDimension,
  CustomDimensionType,
  DimensionFilterExpression
} from '#/src/types/CustomDimension';
import { mockUseModelFieldsReturnValue } from '#/src/utils/test-utils/mocks/mockUseModelFieldsReturnValue';
import { render } from '#/src/utils/test-utils/render';
import { EditDimensionForm } from '../EditDimensionForm';

jest.mock('../../../components/CustomDimension/useCustomDimensionsQuery');
jest.mock('../../../../packages/analytics', () => ({
  ...jest.requireActual('../../../../packages/analytics'),
  useAnalytics: jest.fn()
}));
jest.mock('../../../context/session/hooks/useWorkspace');
jest.mock('../../../../packages/model-field/hooks/useModelFieldsByAdsAccountIds');

type roleIdentifier = [ByRoleMatcher, ByRoleOptions];

const dimensionValueDefinitionTestId = 'dimension-value-definition';
const nameLabelText = /^name$/i;
const descriptionLabelText = /description/i;
const saveDimensionButtonRole: roleIdentifier = ['button', { name: /save dimension/i }];
const groupNameRole: roleIdentifier = ['textbox', { name: /groupname/i }];

const mockDimension: CustomDimension = {
  id: '1',
  workspaceId: '1',
  name: 'Test Dimension',
  description: 'Test Description',
  breakdownType: CustomDimensionType.GROUP_EXPRESSION,
  expressions: [
    {
      groupName: 'Group 1',
      rules: [
        {
          adAccountIds: ['76f447be-fa93-499e-adfe-7d7760fe708a'],
          conditions: [
            { operator: STRING_COMPARISON.IN, propertyName: 'adName', value: ['Test filter'] }
          ],
          operator: LOGICAL_OPERATOR.AND
        }
      ]
    }
  ]
};

const existingValue: Partial<CustomDimension> = {
  name: mockDimension.name,
  description: mockDimension.description,
  breakdownType: mockDimension.breakdownType,
  expressions: mockDimension.expressions as DimensionFilterExpression[]
};

describe('EditDimensionForm', () => {
  const mockUpdateCustomBreakdown = jest.fn();
  const mockTrack = jest.fn();
  const mockOnSuccess = jest.fn();

  beforeEach(() => {
    (useUpdateCustomBreakdownMutation as jest.Mock).mockReturnValue({
      mutateAsync: mockUpdateCustomBreakdown
    });
    (useCustomBreakdownQuery as jest.Mock).mockReturnValue({
      data: [],
      isLoading: false
    });

    (useWorkspace as jest.Mock).mockReturnValue([
      {
        adsAccount: [
          {
            id: '76f447be-fa93-499e-adfe-7d7760fe708a',
            adsAccountName: 'Superside by Superside'
          }
        ]
      }
    ]);

    (useAnalytics as jest.Mock).mockReturnValue({ track: mockTrack });

    (useModelFieldsByAdsAccountIds as jest.Mock).mockReturnValue(mockUseModelFieldsReturnValue);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render the form in edit mode with existing value', async () => {
    render(<EditDimensionForm dimensions={[]} value={existingValue} />);

    await waitFor(() => {
      expect(screen.getByLabelText(nameLabelText)).toHaveValue('Test Dimension');
      expect(screen.getByLabelText(descriptionLabelText)).toHaveValue('Test Description');
    });

    // Verify edit mode
    expect(screen.getByRole(saveDimensionButtonRole[0], saveDimensionButtonRole[1])).toBeDisabled();

    // Verify default values
    expect(screen.getByLabelText(nameLabelText)).toBeDisabled();
    expect(screen.getByTestId(dimensionValueDefinitionTestId)).toBeInTheDocument();
  });

  it('should call the onSubmit and onSuccess functions when the user submits the form', async () => {
    const { user } = render(
      <EditDimensionForm dimensions={[]} value={existingValue} onSuccess={mockOnSuccess} />
    );

    await act(async () => {
      await user.clear(screen.getByLabelText(descriptionLabelText));
      await user.type(screen.getByLabelText(descriptionLabelText), 'Updated Test Description');
    });

    await waitFor(() => {
      expect(
        screen.getByRole(saveDimensionButtonRole[0], saveDimensionButtonRole[1])
      ).not.toBeDisabled();
    });

    await act(async () => {
      await user.click(screen.getByRole(saveDimensionButtonRole[0], saveDimensionButtonRole[1]));
    });

    await waitFor(() => {
      expect(mockUpdateCustomBreakdown).toHaveBeenCalledWith({
        ...existingValue,
        description: 'Updated Test Description'
      });
    });

    await waitFor(() => expect(mockOnSuccess).toHaveBeenCalled());
    await waitFor(() => expect(mockTrack).toHaveBeenCalledWith('customMetric.update'));
  });

  it('should show all input errors when submitting with empty fields', async () => {
    const { user } = render(<EditDimensionForm value={existingValue} dimensions={[]} />);

    await act(async () => {
      await user.clear(screen.getByLabelText(descriptionLabelText));
      await user.clear(screen.getByRole(groupNameRole[0], groupNameRole[1]));

      await user.click(screen.getByRole(saveDimensionButtonRole[0], saveDimensionButtonRole[1]));
    });

    await waitFor(() => {
      expect(screen.getByText(/please type in a value/i)).toBeInTheDocument();
    });
  });
});
