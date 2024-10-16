import { render, screen } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import React, { act } from 'react';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { mockAdAccountsData } from '#/src/utils/test-utils/mocks/mockAdAccountsData';
import { withMockedProviders } from '#/src/utils/test-utils/withMockedProviders';
import { BreakdownSelect as ActualBreakdownSelect } from '../BreakdownSelect';

jest.mock('next/navigation');
jest.mock('../../../../packages/model-field/hooks/useDimensionsOptions');

describe('BreakdownSelect', () => {
  const mockUseDimensionsOptions = useDimensionsOptions as jest.Mock;
  const mockUsePathname = usePathname as jest.Mock;

  const BreakdownSelect = (props: any) =>
    withMockedProviders(<ActualBreakdownSelect {...props} adsAccount={mockAdAccountsData} />);

  beforeEach(() => {
    mockUseDimensionsOptions.mockReturnValue([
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
    ]);
    mockUsePathname.mockReturnValue('/current-path');
  });

  it('should render correctly with default props', () => {
    render(<BreakdownSelect />);

    expect(screen.getByText('Group by')).toBeInTheDocument();
  });

  it('should render with supplied value', () => {
    render(<BreakdownSelect value={'adName'} />);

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
