import { render, screen } from '@testing-library/react';
import React, { act } from 'react';
import { BreakdownSelect as ActualBreakdownSelect } from '#/src/components/filters/breakdown/BreakdownSelect';
import { mockAdAccountsData } from '#/src/utils/test-utils/mocks/mockAdAccountsData';
import { withMockedProviders } from '#/src/utils/test-utils/withMockedProviders';

jest.mock('next/navigation');
jest.mock('../../../../packages/model-field/hooks/useDimensionsOptions');

describe('BreakdownSelect', () => {
  const BreakdownSelect = (props: any) =>
    withMockedProviders(
      <ActualBreakdownSelect
        options={[
          {
            id: 'adName',
            value: 'adName',
            label: 'Ad name',
            tooltip: 'Group together ads with identical ad names',
            group: 'Channel dimensions'
          },
          {
            id: 'adsetName',
            value: 'adsetName',
            label: 'Adset name',
            tooltip: 'Group together ads with identical adset names',
            group: 'Channel dimensions'
          },
          {
            id: 'campaignName',
            value: 'campaignName',
            label: 'Campaign name',
            tooltip: 'Grouped together ads by campaign',
            group: 'Channel dimensions'
          },
          {
            id: 'facebookPageName',
            value: 'facebookPageName',
            label: 'Facebook page',
            tooltip: 'Group together ads by Facebook Page',
            group: 'Channel dimensions'
          }
        ]}
        {...props}
        adsAccount={mockAdAccountsData}
      />
    );

  it('should render correctly with default props', () => {
    render(<BreakdownSelect />);

    expect(screen.getByText('Add secondary breakdown')).toBeInTheDocument();
  });

  it('should render with supplied value', () => {
    render(<BreakdownSelect value={['adName']} index={0} />);

    expect(screen.getByText('Ad name')).toBeInTheDocument();
  });

  it('should render options from useDimensionsOptions', () => {
    render(<BreakdownSelect />);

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
