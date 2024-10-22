import { screen, waitFor } from '@testing-library/react';
import React, { act } from 'react';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useAdBreakdownResultInfiniteScroll } from '#/src/hooks/useAdBreakdownResultInfiniteScroll';
import { mockUseDimensionsOptionsReturnValue } from '#/src/utils/test-utils/mocks/mockUseDimensionsOptionsReturnValue';
import { mockUseModelFieldsReturnValue } from '#/src/utils/test-utils/mocks/mockUseModelFieldsReturnValue';
import { mockWorkspaceData } from '#/src/utils/test-utils/mocks/mockWorkspaceData';
import { render } from '#/src/utils/test-utils/render';
import { AdBreakdownModel } from '../../../types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '../../../types/TimeRangeType';
import { mockAdBreakdownModelData } from '../../../utils/test-utils/mocks/mockAdBreakdownModelData';
import { ReportFilters } from '../ReportFilters';

// Missing tests to be tested in the future with low priority
// USD
// FACEBOOK_PAGE_ID
// BOOLEAN

jest.setTimeout(30000);

// Mock hooks
jest.mock('../../../context/session/hooks/useWorkspace');
jest.mock('../../../../packages/model-field/hooks/useModelFieldsByAdsAccountIds');
jest.mock('../../../../packages/model-field/hooks/useDimensionsOptions');
jest.mock('../../../hooks/useAdBreakdownResultInfiniteScroll');
jest.mock('framer-motion', () => ({
  useInView: jest.fn(() => ({
    ref: jest.fn(),
    inView: true,
    entry: {
      target: null
    }
  }))
}));

const renderFormatMatchers = {
  string: ['equals', 'not equals', 'contains', 'not contains'],
  metric: ['=', '>', '>=', '<', '<='],
  base_string: ['equals', 'not equals']
};

const mockUseWorkspace = useWorkspace as jest.Mock;
const mockUseModelFields = useModelFieldsByAdsAccountIds as jest.Mock;
const mockUseDimensionsOptions = useDimensionsOptions as jest.Mock;
const mockUseAdBreakdownResultInfiniteScroll = useAdBreakdownResultInfiniteScroll as jest.Mock;

describe('ReportFilters', () => {
  // @ts-expect-error mock data
  const mockModel: AdBreakdownModel = {
    ...mockAdBreakdownModelData,
    setAdsAccountId: jest.fn(),
    setDateRange: jest.fn(),
    setBreakdown: jest.fn(),
    setFilters: jest.fn()
  };

  beforeAll(() => {
    mockUseWorkspace.mockReturnValue([mockWorkspaceData]);
    mockUseModelFields.mockReturnValue(mockUseModelFieldsReturnValue);
    mockUseDimensionsOptions.mockReturnValue(mockUseDimensionsOptionsReturnValue);
    mockUseAdBreakdownResultInfiniteScroll.mockReturnValue({
      data: {
        pages: [
          {
            queryResult: {
              result: [
                {
                  adName: 'Superads'
                },
                {
                  adName: 'Superside'
                }
              ]
            }
          }
        ]
      },
      isFetching: false
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should call setAdsAccountId on AdAccountSelect change', async () => {
    mockUseWorkspace.mockReturnValue([
      {
        ...mockWorkspaceData,
        adsAccount: [
          ...mockWorkspaceData.adsAccount,
          {
            id: 'Abc123',
            createdAt: 1699343601,
            updatedAt: 1723048780,
            deletedAt: null,
            type: 'META',
            adsAccountIds: ['356222349028771'],
            lastSync: 1723048780,
            adsAccountName: 'SuperAds by Superside',
            workspaceId: 'a095f8d4-d4a7-425a-9c74-70577e6adac3',
            currency: 'USD',
            failedSync: 0,
            expiredSession: false
          }
        ]
      }
    ]);

    const { user } = render(<ReportFilters model={mockModel} />);

    expect(screen.getByText('Superside by Superside')).toBeInTheDocument();

    await act(async () => {
      await user.click(screen.getByTestId('select-ad-account-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getAllByRole('menuitemcheckbox').length).toBe(2);
    });

    const options = screen.getAllByRole('menuitemcheckbox');
    expect(options[0]).toHaveTextContent('SuperAds by Superside');
    expect(options[1]).toHaveTextContent('Superside by Superside');

    await act(async () => {
      await user.click(screen.getByRole('menuitemcheckbox', { name: 'SuperAds by Superside' }));
    });

    await waitFor(() => {
      expect(mockModel.setAdsAccountId).toHaveBeenCalledWith(['Abc123']);
    });
  });

  it('should call setDateRange on DateRangeFilter change', async () => {
    const { user } = render(<ReportFilters model={mockModel} />);

    await act(async () => {
      await user.click(screen.getByTestId('date-picker-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Last 30 days' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'Last 30 days' }));
    });

    await waitFor(() => {
      expect(mockModel.setDateRange).toHaveBeenCalledWith(null, TIME_RANGE_TYPE.LAST_30_DAYS);
    });
  });

  it('should call setBreakdown on BreakdownSelect change', async () => {
    const { user } = render(<ReportFilters model={mockModel} />);

    await act(async () => {
      await user.click(screen.getByTestId('select-breakdown-dropdown'));
    });
    expect(mockModel.setBreakdown).toBeCalledTimes(0);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Creative' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'Creative' }));
    });

    await waitFor(() => {
      expect(mockModel.setBreakdown).toHaveBeenCalledWith('creative');
    });
  });

  it('unable to add filter when it is disabled', async () => {
    render(<ReportFilters model={mockModel} disabled={true} />);

    expect(screen.queryByTestId('add-filter-dropdown')).not.toBeInTheDocument();
  });

  it('should call setFilters on ValuedAdBreakdownFilter change', async () => {
    mockUseAdBreakdownResultInfiniteScroll.mockReturnValue({
      data: {
        pages: [
          {
            queryResult: {
              result: [
                {
                  campaignName: 'Superads'
                },
                {
                  campaignName: 'Superside'
                }
              ]
            }
          }
        ]
      },
      isFetching: false
    });

    const { user } = render(<ReportFilters model={mockModel} />);

    expect(screen.getByTestId('valued-filter-0-dropdown')).toHaveTextContent(
      'Campaign name contains Superads'
    );

    await act(async () => {
      await user.click(screen.getByTestId('valued-filter-0-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Campaign name');
      expect(screen.getByTestId('select-filter-condition-dropdown')).toHaveTextContent('contains');
      expect(screen.getByTestId('select-filter-value-dropdown')).toHaveValue('Superads');
    });

    // Filter type

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-type-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Ad name' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'Ad name' }));
    });

    mockUseAdBreakdownResultInfiniteScroll.mockReturnValue({
      data: {
        pages: [
          {
            queryResult: {
              result: [
                {
                  adName: 'Superads'
                },
                {
                  adName: 'Superside'
                }
              ]
            }
          }
        ]
      },
      isFetching: false
    });

    // Filter condition

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-condition-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'equals' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'equals' }));
    });

    // Filter value

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-value-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Superside' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'Superside' }));
    });

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-value-dropdown')).toHaveTextContent('Superside');
    });

    await act(async () => {
      await user.click(screen.getByText('Apply'));
    });

    await waitFor(() => {
      expect(mockModel.setFilters).toHaveBeenCalledWith([
        {
          conditions: [{ operator: 'EQUALS', propertyName: 'adName', value: 'Superside' }],
          operator: 'AND'
        }
      ]);
    });
  });

  it('should be able to remove a ValuedAdBreakdownFilter', async () => {
    const { user } = render(<ReportFilters model={mockModel} />);

    expect(screen.getByTestId('valued-filter-0-dropdown')).toHaveTextContent(
      'Campaign name contains Superads'
    );

    await act(async () => {
      await user.click(screen.getByTestId('remove-filter-button'));
    });

    await waitFor(() => {
      expect(mockModel.setFilters).toHaveBeenCalledWith([]);
    });
  });

  it('should call setFilters on new AdBreakdownFilter change', async () => {
    mockUseAdBreakdownResultInfiniteScroll.mockReturnValue({
      data: {
        pages: [
          {
            queryResult: {
              result: [
                {
                  adName: 'Superads'
                },
                {
                  adName: 'Superside'
                }
              ]
            }
          }
        ]
      },
      isFetching: false
    });

    const { user } = render(<ReportFilters model={mockModel} />);

    expect(screen.getByTestId('valued-filter-0-dropdown')).toHaveTextContent(
      'Campaign name contains Superads'
    );

    expect(screen.queryByTestId('valued-filter-1-dropdown')).not.toBeInTheDocument();

    await act(async () => {
      await user.click(screen.getByText('Add filter'));
    });

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Ad name');
      expect(screen.getByTestId('select-filter-condition-dropdown')).toHaveTextContent('equals');
      expect(screen.getByTestId('select-filter-value-dropdown')).not.toHaveValue();
    });

    // Filter type

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-type-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Ad name' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'Ad name' }));
    });

    // Filter condition

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-condition-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'equals' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'equals' }));
    });

    // Filter value

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-value-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Superside' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'Superside' }));
    });

    await act(async () => {
      await user.click(screen.getByText('Apply'));
    });

    await waitFor(() => {
      expect(mockModel.setFilters).toHaveBeenCalledWith([
        {
          conditions: [{ operator: 'CONTAINS', propertyName: 'campaignName', value: 'Superads' }],
          operator: 'AND'
        },
        {
          conditions: [{ operator: 'EQUALS', propertyName: 'adName', value: 'Superside' }],
          operator: 'AND'
        }
      ]);
    });
  });

  // Test that when condition is CONTAINS, select-filter-value-dropdown is text input,
  // and when condition is EQUALS, select-filter-value-dropdown is dropdown
  it('should display correct input', async () => {
    const { user } = render(<ReportFilters model={mockModel} />);

    await act(async () => {
      await user.click(screen.getByText('Add filter'));
    });

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-condition-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'equals' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'equals' }));
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Select value' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-condition-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'contains' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'contains' }));
    });

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-value-dropdown')).toHaveAttribute('role', 'textbox');
    });
  });

  it.each([
    ['Ad name', 'STRING', renderFormatMatchers.string],
    ['Landing page', 'URL', renderFormatMatchers.string],
    ['Facebook page', 'FACEBOOK_PAGE', renderFormatMatchers.string],
    ['Thumbstop', 'PERCENTAGE', renderFormatMatchers.metric],
    ['Cost per Video 25 watched', 'MONEY', renderFormatMatchers.metric],
    ['Reach', 'NUMBER', renderFormatMatchers.metric],
    ['Frequency', 'FLOAT', renderFormatMatchers.metric]
  ])(
    'should display correct filter options for %s (%s)',
    async (name, format, expectedMatchers) => {
      const { user } = render(<ReportFilters model={mockModel} />);

      // Open the filter dropdown
      await act(async () => {
        await user.click(screen.getByText('Add filter'));
      });

      // Select the filter type
      await act(async () => {
        await user.click(screen.getByTestId('select-filter-type-dropdown'));
      });
      const filterOption = await screen.findByRole('menuitemradio', { name });
      await act(async () => {
        await user.click(filterOption);
      });

      // Check the condition dropdown
      await act(async () => {
        await user.click(screen.getByTestId('select-filter-condition-dropdown'));
      });

      // Verify that all expected matchers are present
      for (const matcher of expectedMatchers) {
        expect(screen.getByRole('menuitemradio', { name: matcher })).toBeInTheDocument();
      }
    }
  );
});
