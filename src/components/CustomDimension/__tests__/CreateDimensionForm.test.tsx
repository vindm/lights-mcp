import { ByRoleMatcher, ByRoleOptions, screen, waitFor } from '@testing-library/react';
import React, { act } from 'react';

import { useAnalytics } from '#/packages/analytics';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import {
  useCreateCustomBreakdownMutation,
  useCustomBreakdownQuery
} from '#/src/components/CustomDimension/useCustomDimensionsQuery';
import { STRING_COMPARISON } from '#/src/components/filters/filter/enums';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useAdBreakdownResultInfiniteScroll } from '#/src/hooks/useAdBreakdownResultInfiniteScroll';
import { mockUseModelFieldsReturnValue } from '#/src/utils/test-utils/mocks/mockUseModelFieldsReturnValue';
import { render } from '#/src/utils/test-utils/render';
import { CreateDimensionForm } from '../CreateDimensionForm';

jest.mock('../../../components/CustomDimension/useCustomDimensionsQuery');
jest.mock('../../../../packages/analytics', () => {
  return {
    ...jest.requireActual('../../../../packages/analytics'),
    useAnalytics: jest.fn()
  };
});
jest.mock('../../../context/session/hooks/useWorkspace');
jest.mock('../../../../packages/model-field/hooks/useModelFieldsByAdsAccountIds');
jest.mock('../../../hooks/useAdBreakdownResultInfiniteScroll');

type roleIdentifier = [ByRoleMatcher, ByRoleOptions];

const dimensionValueDefinitionTestId = 'dimension-value-definition';
const dimensionValueExtractionTestId = 'dimension-value-extraction';
const nameLabelText = /^name$/i;
const descriptionLabelText = /description/i;
const defineDimensionValuesRole: roleIdentifier = ['button', { name: /define group conditions/i }];
const addValueRole: roleIdentifier = ['button', { name: /add value/i }];
const createDimensionButtonRole: roleIdentifier = ['button', { name: /create/i }];

describe('CreateDimensionForm', () => {
  const mockCreateCustomBreakdown = jest.fn();
  const mockTrack = jest.fn();
  const mockOnSuccess = jest.fn();
  const mockUseAdBreakdownResultInfiniteScroll = useAdBreakdownResultInfiniteScroll as jest.Mock;

  beforeAll(() => {
    mockUseAdBreakdownResultInfiniteScroll.mockReturnValue({
      data: {
        pages: [
          {
            queryResult: {
              result: [
                {
                  adName: 'Test filter 1'
                },
                {
                  adName: 'Test filter 2'
                }
              ]
            }
          }
        ]
      },
      isFetching: false
    });
  });

  beforeEach(() => {
    (useCreateCustomBreakdownMutation as jest.Mock).mockReturnValue({
      mutateAsync: mockCreateCustomBreakdown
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

  it('should render the form with default values', async () => {
    await act(async () => {
      render(<CreateDimensionForm dimensions={[]} />);
    });

    expect(screen.getByLabelText(nameLabelText)).toBeInTheDocument();
    expect(screen.getByLabelText(descriptionLabelText)).toBeInTheDocument();
    expect(
      screen.getByRole(defineDimensionValuesRole[0], defineDimensionValuesRole[1])
    ).toBeInTheDocument();
    expect(screen.getByRole(addValueRole[0], addValueRole[1])).toBeInTheDocument();
    expect(
      screen.getByRole(createDimensionButtonRole[0], createDimensionButtonRole[1])
    ).toBeInTheDocument();

    // Default value should be set to 'definition mode'
    expect(screen.getAllByTestId(dimensionValueDefinitionTestId).length).toBe(1);
    expect(screen.queryAllByTestId(dimensionValueExtractionTestId).length).toBe(0);
  });

  it('should show dimension values modes when the user click Define dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} />);

    await act(async () => {
      await user.click(
        screen.getByRole(defineDimensionValuesRole[0], defineDimensionValuesRole[1])
      );
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /define group conditions/i })).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: /extract from naming convention/i })
      ).toBeInTheDocument();
    });
  });

  it('should change from define group conditions to extract from naming convention when user choose option', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} />);

    await act(async () => {
      await user.click(
        screen.getByRole(defineDimensionValuesRole[0], defineDimensionValuesRole[1])
      );
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /define group conditions/i })).toBeVisible();
      expect(screen.getByRole('button', { name: /extract from naming convention/i })).toBeVisible();
    });

    expect(screen.getAllByTestId(dimensionValueDefinitionTestId).length).toBe(1);
    expect(screen.queryAllByTestId(dimensionValueExtractionTestId).length).toBe(0);

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /extract from naming convention/i }));
    });

    await waitFor(() => {
      expect(screen.queryAllByTestId(dimensionValueDefinitionTestId).length).toBe(0);
      expect(screen.getAllByTestId(dimensionValueExtractionTestId).length).toBe(1);
    });
  });

  it('should be able to add value - Define dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} />);

    await act(async () => {
      await user.click(screen.getByRole(addValueRole[0], addValueRole[1]));
    });

    expect(screen.getAllByTestId(dimensionValueDefinitionTestId).length).toBe(2);
  });

  it('should be able to add value - Extract dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} />);

    await act(async () => {
      await user.click(
        screen.getByRole(defineDimensionValuesRole[0], defineDimensionValuesRole[1])
      );
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /extract from naming convention/i }));
    });

    await act(async () => {
      await user.click(screen.getByRole(addValueRole[0], addValueRole[1]));
    });

    expect(screen.getAllByTestId(dimensionValueExtractionTestId).length).toBe(2);
  });

  it('should be able to remove value - Define dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} />);

    await act(async () => {
      await user.click(screen.getByRole(addValueRole[0], addValueRole[1]));
    });

    expect(screen.getAllByTestId(dimensionValueDefinitionTestId).length).toBe(2);

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /^remove value 0$/i }));
    });

    expect(screen.getAllByTestId(dimensionValueDefinitionTestId).length).toBe(1);
  });

  it('should be able to remove value - Extract dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} />);

    await act(async () => {
      await user.click(
        screen.getByRole(defineDimensionValuesRole[0], defineDimensionValuesRole[1])
      );
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /extract from naming convention/i }));
    });

    await act(async () => {
      await user.click(screen.getByRole(addValueRole[0], addValueRole[1]));
    });

    expect(screen.getAllByTestId(dimensionValueExtractionTestId).length).toBe(2);

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /^remove value 0$/i }));
    });

    expect(screen.getAllByTestId(dimensionValueExtractionTestId).length).toBe(1);
  });

  it('should be able to add rule - Define dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} />);

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /add rule/i }));
    });

    expect(screen.getAllByTestId('dimension-value-rule').length).toBe(2);
  });

  it('should be able to remove rule - Define dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} />);

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /add rule/i }));
    });

    expect(screen.getAllByTestId('dimension-value-rule').length).toBe(2);

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /^remove rule 0$/i }));
    });

    expect(screen.getAllByTestId('dimension-value-rule').length).toBe(1);
  });

  it('should show all input errors - Define dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} />);

    await act(async () => {
      await user.click(screen.getByRole(addValueRole[0], addValueRole[1]));
    });

    expect(screen.getAllByTestId(dimensionValueDefinitionTestId).length).toBe(2);

    await act(async () => {
      await user.type(screen.getByRole('textbox', { name: 'expressions.0.groupName' }), 'Test');
    });

    await act(async () => {
      await user.click(
        screen.getByRole(createDimensionButtonRole[0], createDimensionButtonRole[1])
      );
    });

    await act(async () => {
      await user.clear(screen.getByRole('textbox', { name: 'expressions.0.groupName' }));
    });

    await waitFor(() => {
      expect(screen.getByText(/please type in a name/i)).toBeInTheDocument();
      expect(screen.getAllByText(/please type in a value/i).length).toBe(2);
      expect(screen.getAllByText(/please choose channel and filters/i).length).toBe(2);
    });
  });

  it('should show all input errors - Extract dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} />);

    await act(async () => {
      await user.click(
        screen.getByRole(defineDimensionValuesRole[0], defineDimensionValuesRole[1])
      );
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /extract from naming convention/i }));
    });

    await act(async () => {
      await user.click(screen.getByRole(addValueRole[0], addValueRole[1]));
    });

    await act(async () => {
      await user.type(screen.getByRole('textbox', { name: 'expressions.0.expression' }), 'Test');
    });

    await act(async () => {
      await user.click(
        screen.getByRole(createDimensionButtonRole[0], createDimensionButtonRole[1])
      );
    });

    await act(async () => {
      await user.clear(screen.getByRole('textbox', { name: 'expressions.0.expression' }));
    });

    await waitFor(() => {
      expect(screen.getByText(/please type in a name/i)).toBeInTheDocument();
      expect(screen.getAllByText(/please type in an extractor expression/i).length).toBe(2);
    });
  });

  it('should call the onSubmit and onSuccess functions when the user submits the form - Define dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} onSuccess={mockOnSuccess} />);

    await act(async () => {
      await user.type(screen.getByLabelText(nameLabelText), 'Test');
    });

    await act(async () => {
      await user.type(screen.getByLabelText(descriptionLabelText), 'Test description');
    });

    await act(async () => {
      await user.type(
        screen.getByRole('textbox', { name: 'expressions.0.groupName' }),
        'Test group name'
      );
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /Add filters/i }));
    });

    await waitFor(() => {
      expect(screen.getByTestId('adbreakdown-filter-form')).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-value-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('group')).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemcheckbox', { name: 'Test filter 1' }));
    });

    await waitFor(() => {
      expect(screen.getByRole('menuitemcheckbox', { name: 'Test filter 1' })).toBeChecked();
    });

    await act(async () => {
      await user.click(screen.getByTestId('select-apply-button'));
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /^apply$/i }));
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /create/i })).not.toBeDisabled();
    });

    await act(async () => {
      await user.click(
        screen.getByRole(createDimensionButtonRole[0], createDimensionButtonRole[1])
      );
    });

    await waitFor(() => {
      expect(mockCreateCustomBreakdown).toHaveBeenCalledWith({
        breakdownType: 'GROUP_EXPRESSION',
        description: 'Test description',
        expressions: [
          {
            groupName: 'Test group name',
            rules: [
              {
                adAccountIds: ['76f447be-fa93-499e-adfe-7d7760fe708a'],
                conditions: [
                  {
                    operator: STRING_COMPARISON.IN,
                    propertyName: 'adName',
                    value: ['Test filter 1']
                  }
                ],
                operator: 'AND'
              }
            ]
          }
        ],
        name: 'Test'
      });
    });

    await waitFor(() => expect(mockOnSuccess).toHaveBeenCalled());

    await waitFor(() => expect(mockTrack).toHaveBeenCalledWith('customMetric.create'));
  }, 10000);

  it('should call the onSubmit and onSuccess functions when the user submits the form - Extract dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} onSuccess={mockOnSuccess} />);

    await act(async () => {
      await user.type(screen.getByLabelText(nameLabelText), 'Test');
    });

    await act(async () => {
      await user.type(screen.getByLabelText(descriptionLabelText), 'Test description');
    });

    await act(async () => {
      await user.click(
        screen.getByRole(defineDimensionValuesRole[0], defineDimensionValuesRole[1])
      );
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /extract from naming convention/i }));
    });

    await act(async () => {
      await user.type(
        screen.getByRole('textbox', { name: 'expressions.0.expression' }),
        "SPLIT_PART(#adName,'-',4)"
      );
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /add filters/i }));
    });

    await waitFor(() => {
      expect(screen.getByTestId('adbreakdown-filter-form')).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-value-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('group')).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemcheckbox', { name: 'Test filter 1' }));
    });

    await waitFor(() => {
      expect(screen.getByRole('menuitemcheckbox', { name: 'Test filter 1' })).toBeChecked();
    });

    await act(async () => {
      await user.click(screen.getByTestId('select-apply-button'));
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /^apply$/i }));
    });

    await waitFor(() => {
      const createButton = screen.getByRole('button', { name: /create/i });
      expect(createButton).not.toBeDisabled();
      expect(createButton).toBeEnabled();
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /create/i }));
    });

    await waitFor(() => {
      expect(mockCreateCustomBreakdown).toHaveBeenCalledWith({
        breakdownType: 'EXTRACT_EXPRESSION',
        description: 'Test description',
        expressions: [
          {
            expression: "SPLIT_PART(#adName,'-',4)",
            rule: {
              adAccountIds: ['76f447be-fa93-499e-adfe-7d7760fe708a'],
              conditions: [
                { operator: STRING_COMPARISON.IN, propertyName: 'adName', value: ['Test filter 1'] }
              ],
              operator: 'AND'
            }
          }
        ],
        name: 'Test'
      });
    });

    await waitFor(() => {
      expect(mockOnSuccess).toHaveBeenCalled();
    });

    await waitFor(() => {
      expect(mockTrack).toHaveBeenCalledWith('customMetric.create');
    });
  }, 10000);

  it('should call the onSubmit and onSuccess functions when the user submits the form withou filters - Extract dimension values', async () => {
    const { user } = render(<CreateDimensionForm dimensions={[]} onSuccess={mockOnSuccess} />);

    await act(async () => {
      await user.type(screen.getByLabelText(nameLabelText), 'Test');
    });

    await act(async () => {
      await user.type(screen.getByLabelText(descriptionLabelText), 'Test description');
    });

    await act(async () => {
      await user.click(
        screen.getByRole(defineDimensionValuesRole[0], defineDimensionValuesRole[1])
      );
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /extract from naming convention/i }));
    });

    await act(async () => {
      await user.type(
        screen.getByRole('textbox', { name: 'expressions.0.expression' }),
        "SPLIT_PART(#adName,'-',4)"
      );
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /create/i })).not.toBeDisabled();
    });

    await act(async () => {
      await user.click(
        screen.getByRole(createDimensionButtonRole[0], createDimensionButtonRole[1])
      );
    });

    await waitFor(() => {
      expect(mockCreateCustomBreakdown).toHaveBeenCalledWith({
        breakdownType: 'EXTRACT_EXPRESSION',
        description: 'Test description',
        expressions: [
          {
            expression: "SPLIT_PART(#adName,'-',4)",
            rule: {
              adAccountIds: ['76f447be-fa93-499e-adfe-7d7760fe708a'],
              operator: 'AND'
            }
          }
        ],
        name: 'Test'
      });
    });

    await waitFor(() => expect(mockOnSuccess).toHaveBeenCalled());

    await waitFor(() => expect(mockTrack).toHaveBeenCalledWith('customMetric.create'));
  });
});
