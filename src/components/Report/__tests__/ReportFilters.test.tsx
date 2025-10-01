import { getLocalTimeZone, today } from '@internationalized/date';
import { screen, waitFor } from '@testing-library/react';
import React, { act } from 'react';
import {
  useWorkspaceLatestSelectedAdsAccountId,
  useWorkspaceLatestSelectedAdsAccountIds
} from '#/packages/ads-account/hooks/useWorkspaceLatestSelectedAdsAccountId';
import { useAdBreakdownResultInfiniteScroll } from '#/packages/answer/queries/useAdBreakdownResultInfiniteScroll';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { STRING_COMPARISON } from '#/src/components/filters/filter/enums';
import { AICopilotContext } from '#/src/components/Page/PageLayout/PageLayout';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { mockUseDimensionsOptionsReturnValue } from '#/src/utils/test-utils/mocks/mockUseDimensionsOptionsReturnValue';
import { mockUseModelFieldsReturnValue } from '#/src/utils/test-utils/mocks/mockUseModelFieldsReturnValue';
import { mockWorkspaceData } from '#/src/utils/test-utils/mocks/mockWorkspaceData';
import { render } from '#/src/utils/test-utils/render';
import { AdBreakdownModel } from '../../../../packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '../../../../packages/model/types/TimeRangeType';
import { mockAdBreakdownModelData } from '../../../utils/test-utils/mocks/mockAdBreakdownModelData';
import { ReportFilters as BaseReportFilters } from '../ReportFilters';

interface ReportFiltersTestProps {
  model: AdBreakdownModel;
  loading?: boolean;
  disabled?: boolean;
}

const ReportFilters = (props: ReportFiltersTestProps) => (
  <AICopilotContext.Provider value={{ toggleChat: jest.fn(), init: jest.fn() }}>
    <BaseReportFilters {...props} />
  </AICopilotContext.Provider>
);

// Missing tests to be tested in the future with low priority
// USD
// FACEBOOK_PAGE_ID
// BOOLEAN

jest.setTimeout(30000);

jest.mock('@unleash/nextjs', () => {
  const actual = jest.requireActual('@unleash/nextjs');
  return {
    ...actual,
    useFlags: jest.fn(() => [])
  };
});

// Mock hooks
jest.mock('../../../../src/libs/session/workspace/useWorkspace');
jest.mock('../../../../packages/model-field/hooks/useModelFieldsByAdsAccountIds');
jest.mock('../../../../packages/model-field/hooks/useDimensionsOptions');
jest.mock('../../../../packages/answer/queries/useAdBreakdownResultInfiniteScroll');
jest.mock('../../../../packages/ads-account/hooks/useWorkspaceLatestSelectedAdsAccountId');
jest.mock('framer-motion', () => ({
  useInView: jest.fn(() => ({
    ref: jest.fn(),
    inView: true,
    entry: {
      target: null
    }
  })),
  AnimatePresence: (props: any) => props.children,
  motion: { div: (props: any) => <div>{props.children}</div> }
}));

const mockUseWorkspace = useWorkspace as jest.Mock;
const mockUseModelFields = useModelFieldsByAdsAccountIds as jest.Mock;
const mockUseDimensionsOptions = useDimensionsOptions as jest.Mock;
const mockUseAdBreakdownResultInfiniteScroll = useAdBreakdownResultInfiniteScroll as jest.Mock;
const mockUseWorkspaceLatestSelectedAdsAccountId =
  useWorkspaceLatestSelectedAdsAccountId as jest.Mock;
const mockUseWorkspaceLatestSelectedAdsAccountIds =
  useWorkspaceLatestSelectedAdsAccountIds as jest.Mock;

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
    mockUseWorkspaceLatestSelectedAdsAccountId.mockReturnValue(jest.fn());
    mockUseWorkspaceLatestSelectedAdsAccountIds.mockReturnValue(jest.fn());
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
            adsAccountName: 'Superads by Superside',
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
      expect(screen.getAllByRole('menuitemradio').length).toBe(2);
    });

    const options = screen.getAllByRole('menuitemradio');
    expect(options[0]).toHaveTextContent('Superads by Superside');
    expect(options[1]).toHaveTextContent('Superside by Superside');

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'Superads by Superside' }));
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

    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'Apply' }));
    });

    await waitFor(() => {
      expect(mockModel.setDateRange).toHaveBeenCalledWith(
        {
          end: today(getLocalTimeZone()).subtract({ days: 1 }).toString(),
          start: today(getLocalTimeZone()).subtract({ days: 30 }).toString()
        },
        TIME_RANGE_TYPE.LAST_30_DAYS,
        null,
        { timeRangeType: undefined },
        undefined,
        undefined
      );
    });
  });

  it.skip('should call setBreakdown on BreakdownSelect change', async () => {
    const { user } = render(<ReportFilters model={mockModel} />);

    await act(async () => {
      await user.click(screen.getByTestId('select-breakdown-dropdown'));
    });
    expect(mockModel.setBreakdown).toBeCalledTimes(0);

    // await waitFor(() => {
    //   expect(screen.getByRole('button', { name: 'Creative' })).toBeInTheDocument();
    // });

    await act(async () => {
      // await user.click(screen.getByRole('button', { name: 'Creative' }));
      await user.click(screen.getByText('Creative'));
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
      expect(screen.getByRole('menuitemradio', { name: 'is' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'is' }));
    });

    // Filter value

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-value-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Superside' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'Superside' }));
    });

    await waitFor(() => {
      expect(screen.getByTestId('select-filter-value-dropdown')).toHaveTextContent(
        'Superads1 more'
      );
    });

    await act(async () => {
      await user.click(screen.getByTestId('select-apply-button'));
    });

    await act(async () => {
      await user.click(screen.getByText('Apply'));
    });

    await waitFor(() => {
      expect(mockModel.setFilters).toHaveBeenCalledWith([
        {
          conditions: [
            {
              operator: STRING_COMPARISON.IN,
              propertyName: 'adName',
              value: ['Superads', 'Superside']
            }
          ],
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
      expect(screen.getByTestId('select-filter-condition-dropdown')).toHaveTextContent('is');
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
      expect(screen.getByRole('menuitemradio', { name: 'is' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'is' }));
    });

    // Filter value

    await act(async () => {
      await user.click(screen.getByTestId('select-filter-value-dropdown'));
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Superside' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'Superside' }));
    });

    await act(async () => {
      await user.click(screen.getByTestId('select-apply-button'));
    });

    await act(async () => {
      await user.click(screen.getByText('Apply'));
    });

    await waitFor(() => {
      expect(mockModel.setFilters).toHaveBeenCalledWith([
        {
          conditions: [
            {
              operator: STRING_COMPARISON.CONTAINS,
              propertyName: 'campaignName',
              value: 'Superads'
            }
          ],
          operator: 'AND'
        },
        {
          conditions: [
            { operator: STRING_COMPARISON.IN, propertyName: 'adName', value: ['Superside'] }
          ],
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
      expect(screen.getByRole('menuitemradio', { name: 'is' })).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('menuitemradio', { name: 'is' }));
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
});
