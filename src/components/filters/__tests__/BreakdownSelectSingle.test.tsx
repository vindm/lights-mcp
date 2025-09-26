import { render, screen } from '@testing-library/react';
import React, { act } from 'react';
import { Breakdown } from '#/packages/model-field';
import {
  BreakdownSelectSingle,
  BreakdownSelectSingleProps
} from '#/src/components/filters/breakdown/BreakdownSelect';
import { mockAdAccountsData } from '#/src/utils/test-utils/mocks/mockAdAccountsData';
import { withMockedProviders } from '#/src/utils/test-utils/withMockedProviders';

jest.mock('../../../../packages/model-field/hooks/useDimensionsOptions');

describe('BreakdownSelect', () => {
  const BreakdownSelectSingleWithOptions = (
    props: Omit<BreakdownSelectSingleProps, 'options' | 'onChange' | 'adsAccounts' | 'onOpenChange'>
  ) =>
    withMockedProviders(
      <BreakdownSelectSingle
        options={[
          {
            id: Breakdown.AD_NAME,
            label: 'Ad name',
            tooltip: 'Group together ads with identical ad names',
            group: 'Channel dimensions'
          },
          {
            id: Breakdown.ADSET_NAME,
            label: 'Adset name',
            tooltip: 'Group together ads with identical adset names',
            group: 'Channel dimensions'
          },
          {
            id: Breakdown.CAMPAIGN_NAME,
            label: 'Campaign name',
            tooltip: 'Grouped together ads by campaign',
            group: 'Channel dimensions'
          },
          {
            id: Breakdown.FACEBOOK_PAGE_NAME,
            label: 'Facebook page',
            tooltip: 'Group together ads by Facebook Page',
            group: 'Channel dimensions'
          }
        ]}
        // eslint-disable-next-line @typescript-eslint/no-empty-function
        onChange={() => {}}
        // eslint-disable-next-line @typescript-eslint/no-empty-function
        onOpenChange={() => {}}
        {...props}
        adsAccounts={mockAdAccountsData}
      />
    );

  it('should render correctly with default props', () => {
    render(<BreakdownSelectSingleWithOptions />);

    expect(screen.getByText('Add breakdown')).toBeInTheDocument();
  });

  it('should render with supplied value', () => {
    render(<BreakdownSelectSingleWithOptions value={Breakdown.AD_NAME} />);

    expect(screen.getByText('Ad name')).toBeInTheDocument();
  });

  it('should render options from useDimensionsOptions', () => {
    render(<BreakdownSelectSingleWithOptions />);

    act(() => {
      screen.getByRole('button').click();
    });

    const options = screen.getAllByRole('menuitemradio');

    expect(options).toHaveLength(4);
    expect(options[0]).toHaveTextContent('Ad name');
    expect(options[1]).toHaveTextContent('Adset name');
    expect(options[2]).toHaveTextContent('Campaign name');
    expect(options[3]).toHaveTextContent('Facebook page');
  });
});
