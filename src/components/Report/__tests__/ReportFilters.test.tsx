import { userEvent } from '@storybook/test';
import { render, screen, waitFor } from '@testing-library/react';
import React, { act } from 'react';
import { useDimensionsOptions } from '#/packages/model-fields/hooks/useDimensionsOptions';
import { useModelFields } from '#/packages/model-fields/hooks/useModelFields';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useAdBreakdownResultInfiniteScroll } from '#/src/hooks/useAdBreakdownResultInfiniteScroll';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { mockAdBreakdownModelData } from '#/src/utils/test-utils/mocks/mockAdBreakdownModelData';
import { mockUseDimensionsOptionsReturnValue } from '#/src/utils/test-utils/mocks/mockUseDimensionsOptionsReturnValue';
import { mockUseModelFieldsReturnValue } from '#/src/utils/test-utils/mocks/mockUseModelFieldsReturnValue';
import { mockWorkspaceData } from '#/src/utils/test-utils/mocks/mockWorkspaceData';
import { withMockedProviders } from '#/src/utils/test-utils/withMockedProviders';
import { ReportFilters } from '../ReportFilters';

// Missing tests to be tested in the future with low priority
// USD
// FACEBOOK_PAGE_ID
// BOOLEAN

jest.setTimeout(30000);

// Mock hooks
jest.mock('../../../context/session/hooks/useWorkspace');
jest.mock('../../../../packages/model-fields/hooks/useModelFields');
jest.mock('../../../../packages/model-fields/hooks/useDimensionsOptions');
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
const mockUseModelFields = useModelFields as jest.Mock;
const mockUseDimensionsOptions = useDimensionsOptions as jest.Mock;
const mockUseAdBreakdownResultInfiniteScroll = useAdBreakdownResultInfiniteScroll as jest.Mock;

const TestComponent = (props: any) => withMockedProviders(<ReportFilters {...props} />);

describe('ReportFilters', () => {
  // @ts-expect-error mock data
  const mockModel: AdBreakdownModel = {
    ...mockAdBreakdownModelData,
    setAdsAccountId: jest.fn(),
    setDateRange: jest.fn(),
    setBreakdown: jest.fn(),
    setFilters: jest.fn()
  };

  beforeEach(() => {
    mockUseWorkspace.mockReturnValue([mockWorkspaceData]);
    mockUseModelFields.mockReturnValue(mockUseModelFieldsReturnValue);
    mockUseDimensionsOptions.mockReturnValue(mockUseDimensionsOptionsReturnValue);
    mockUseAdBreakdownResultInfiniteScroll.mockReturnValue({
      data: {
        pages: [
          {
            result: [
              {
                adName: 'Superads'
              },
              {
                adName: 'Superside'
              }
            ]
          }
        ]
      },
      isFetching: false
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render AdAccountSelect with correct props', () => {
    render(<TestComponent model={mockModel} />);
    expect(screen.getByText('Superside by Superside')).toBeInTheDocument();
  });

  it('should render DateRangeFilter with correct props', () => {
    render(<TestComponent model={mockModel} />);
    expect(screen.getByTestId('date-picker-dropdown')).toBeInTheDocument();
  });

  it('should render BreakdownSelect with correct props', () => {
    render(<TestComponent model={mockModel} />);
    waitFor(() => {
      expect(screen.getByTestId('select-breakdown-dropdown')).toBeInTheDocument();
    });
  });

  it('should render ValuedAdBreakdownFilter for each filter', async () => {
    render(<TestComponent model={mockModel} />);

    await waitFor(() => {
      expect(screen.getByTestId('valued-filter-0-dropdown')).toHaveTextContent(
        'Campaign name contains Superads'
      );
    });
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
            adsAccountId: '356222349028771',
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

    render(<TestComponent model={mockModel} />);

    await userEvent.click(screen.getByTestId('select-ad-account-dropdown'));

    await waitFor(() => {
      expect(screen.getAllByRole('menuitemradio').length).toBe(2);
    });

    const options = screen.getAllByRole('menuitemradio');
    expect(options[0]).toHaveTextContent('SuperAds by Superside');
    expect(options[1]).toHaveTextContent('Superside by Superside');

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'SuperAds by Superside' }));

    await waitFor(() => {
      expect(mockModel.setAdsAccountId).toHaveBeenCalledWith('Abc123');
    });
  });

  it('should call setDateRange on DateRangeFilter change', async () => {
    render(<TestComponent model={mockModel} />);

    await userEvent.click(screen.getByTestId('date-picker-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Last 30 days' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('button', { name: 'Last 30 days' }));

    await waitFor(() => {
      expect(mockModel.setDateRange).toHaveBeenCalledWith(null, TIME_RANGE_TYPE.LAST_30_DAYS);
    });
  });

  it('should call setBreakdown on BreakdownSelect change', async () => {
    render(<TestComponent model={mockModel} />);

    await userEvent.click(screen.getByTestId('select-breakdown-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Creative' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Creative' }));

    await waitFor(() => {
      expect(mockModel.setBreakdown).toHaveBeenCalledWith('creative');
    });
  });

  it('unable to add filter when it is disabled', async () => {
    render(<TestComponent model={mockModel} disabled={true} />);

    expect(screen.queryByTestId('add-filter-dropdown')).not.toBeInTheDocument();
  });

  it.skip('should call setFilters on ValuedAdBreakdownFilter change', async () => {
    mockUseAdBreakdownResultInfiniteScroll.mockReturnValue({
      data: {
        pages: [
          {
            result: [
              {
                campaignName: 'Superads'
              },
              {
                campaignName: 'Superside'
              }
            ]
          }
        ]
      },
      isFetching: false
    });

    render(<TestComponent model={mockModel} />);

    expect(screen.getByTestId('valued-filter-0-dropdown')).toHaveTextContent(
      'Campaign name contains Superads'
    );

    await userEvent.click(screen.getByTestId('valued-filter-0-dropdown'));

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Campaign name');
      expect(screen.getByTestId('select-filter-condition-dropdown')).toHaveTextContent('contains');
      expect(screen.getByTestId('select-filter-value-dropdown')).toHaveTextContent('Superads');
    });

    // Filter type

    await userEvent.click(screen.getByTestId('select-filter-type-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Ad name' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Ad name' }));

    mockUseAdBreakdownResultInfiniteScroll.mockReturnValue({
      data: {
        pages: [
          {
            result: [
              {
                adName: 'Superads'
              },
              {
                adName: 'Superside'
              }
            ]
          }
        ]
      },
      isFetching: false
    });

    // Filter condition

    await userEvent.click(screen.getByTestId('select-filter-condition-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'equals' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'equals' }));

    // Filter value

    await userEvent.click(screen.getByTestId('select-filter-value-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Superside' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Superside' }));

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-value-dropdown')).toHaveTextContent('Superside');
    });

    await userEvent.click(screen.getByText('Apply'));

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
    render(<TestComponent model={mockModel} />);

    expect(screen.getByTestId('valued-filter-0-dropdown')).toHaveTextContent(
      'Campaign name contains Superads'
    );

    await userEvent.click(screen.getByTestId('remove-filter-button'));

    await waitFor(() => {
      expect(mockModel.setFilters).toHaveBeenCalledWith([]);
    });
  });

  it.skip('should call setFilters on new AdBreakdownFilter change', async () => {
    mockUseAdBreakdownResultInfiniteScroll.mockReturnValue({
      data: {
        pages: [
          {
            result: [
              {
                adName: 'Superads'
              },
              {
                adName: 'Superside'
              }
            ]
          }
        ]
      },
      isFetching: false
    });

    render(<TestComponent model={mockModel} />);

    expect(screen.getByTestId('valued-filter-0-dropdown')).toHaveTextContent(
      'Campaign name contains Superads'
    );

    expect(screen.queryByTestId('valued-filter-1-dropdown')).not.toBeInTheDocument();

    await act(async () => {
      await userEvent.click(screen.getByText('Add filter'));
    });

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Ad name');
      expect(screen.getByTestId('select-filter-condition-dropdown')).toHaveTextContent('equals');
      expect(screen.getByTestId('select-filter-value-dropdown')).not.toHaveValue();
    });

    // Filter type

    await userEvent.click(screen.getByTestId('select-filter-type-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Ad name' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Ad name' }));

    // Filter condition

    await userEvent.click(screen.getByTestId('select-filter-condition-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'contains' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'contains' }));

    // Filter value

    await userEvent.click(screen.getByTestId('select-filter-value-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Superside' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Superside' }));

    await act(async () => {
      await userEvent.click(screen.getByText('Apply'));
    });

    await waitFor(() => {
      expect(mockModel.setFilters).toHaveBeenCalledWith([
        {
          conditions: [{ operator: 'CONTAINS', propertyName: 'campaignName', value: 'Superads' }],
          operator: 'AND'
        },
        {
          conditions: [{ operator: 'CONTAINS', propertyName: 'adName', value: 'Superside' }],
          operator: 'AND'
        }
      ]);
    });
  });

  it('should be able to see all filters for format STRING', async () => {
    render(<TestComponent model={mockModel} />);

    await userEvent.click(screen.getByText('Add filter'));

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Ad name');
    });

    // Filter type

    await userEvent.click(screen.getByTestId('select-filter-type-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Ad name' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Ad name' }));

    // Filter condition

    await userEvent.click(screen.getByTestId('select-filter-condition-dropdown'));

    await waitFor(() => {
      renderFormatMatchers.string.forEach((matcher) => {
        expect(screen.getByRole('menuitemradio', { name: matcher })).toBeInTheDocument();
      });
    });
  });
  it('should be able to see all filters for format URL', async () => {
    render(<TestComponent model={mockModel} />);

    await userEvent.click(screen.getByText('Add filter'));

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Ad name');
    });

    // Filter type

    await userEvent.click(screen.getByTestId('select-filter-type-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Landing page' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Landing page' }));

    // Filter condition

    await userEvent.click(screen.getByTestId('select-filter-condition-dropdown'));

    await waitFor(() => {
      renderFormatMatchers.string.forEach((matcher) => {
        expect(screen.getByRole('menuitemradio', { name: matcher })).toBeInTheDocument();
      });
    });
  });
  it('should be able to see all filters for format FACEBOOK_PAGE', async () => {
    render(<TestComponent model={mockModel} />);

    await userEvent.click(screen.getByText('Add filter'));

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Ad name');
    });

    // Filter type

    await userEvent.click(screen.getByTestId('select-filter-type-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Ad name' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Facebook page' }));

    // Filter condition

    await userEvent.click(screen.getByTestId('select-filter-condition-dropdown'));

    await waitFor(() => {
      renderFormatMatchers.string.forEach((matcher) => {
        expect(screen.getByRole('menuitemradio', { name: matcher })).toBeInTheDocument();
      });
    });
  });

  it('should be able to see all filters for format PERCENTAGE', async () => {
    render(<TestComponent model={mockModel} />);

    await userEvent.click(screen.getByText('Add filter'));

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Ad name');
    });

    // Filter type

    await userEvent.click(screen.getByTestId('select-filter-type-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Ad name' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Thumbstop' }));

    // Filter condition

    await userEvent.click(screen.getByTestId('select-filter-condition-dropdown'));

    await waitFor(() => {
      renderFormatMatchers.metric.forEach((matcher) => {
        expect(screen.getByRole('menuitemradio', { name: matcher })).toBeInTheDocument();
      });
    });
  });

  it('should be able to see all filters for format MONEY', async () => {
    render(<TestComponent model={mockModel} />);

    await userEvent.click(screen.getByText('Add filter'));

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Ad name');
    });

    // Filter type

    await userEvent.click(screen.getByTestId('select-filter-type-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Ad name' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Cost per Video 25 watched' }));

    // Filter condition

    await userEvent.click(screen.getByTestId('select-filter-condition-dropdown'));

    await waitFor(() => {
      renderFormatMatchers.metric.forEach((matcher) => {
        expect(screen.getByRole('menuitemradio', { name: matcher })).toBeInTheDocument();
      });
    });
  });
  it('should be able to see all filters for format NUMBER', async () => {
    render(<TestComponent model={mockModel} />);

    await userEvent.click(screen.getByText('Add filter'));

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Ad name');
    });

    // Filter type

    await userEvent.click(screen.getByTestId('select-filter-type-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Ad name' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Reach' }));

    // Filter condition

    await userEvent.click(screen.getByTestId('select-filter-condition-dropdown'));

    await waitFor(() => {
      renderFormatMatchers.metric.forEach((matcher) => {
        expect(screen.getByRole('menuitemradio', { name: matcher })).toBeInTheDocument();
      });
    });
  });
  it('should be able to see all filters for format FLOAT', async () => {
    render(<TestComponent model={mockModel} />);

    await userEvent.click(screen.getByText('Add filter'));

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-type-dropdown')).toHaveTextContent('Ad name');
    });

    // Filter type

    await userEvent.click(screen.getByTestId('select-filter-type-dropdown'));

    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Ad name' })).toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Frequency' }));

    // Filter condition

    await userEvent.click(screen.getByTestId('select-filter-condition-dropdown'));

    await waitFor(() => {
      renderFormatMatchers.metric.forEach((matcher) => {
        expect(screen.getByRole('menuitemradio', { name: matcher })).toBeInTheDocument();
      });
    });
  });
});
