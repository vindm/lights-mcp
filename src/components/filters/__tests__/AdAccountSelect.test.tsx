import { render, screen } from '@testing-library/react';
import React, { act } from 'react';
import { usePlatformOptions } from '#/packages/ads-account/hooks/usePlatformOptions';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { withMockedProviders } from '#/src/utils/test-utils/withMockedProviders';
import { AdAccountSelect as ActualAdAccountSelect } from '../AdAccountSelect';

jest.mock('../../../context/session/hooks/useWorkspace');
jest.mock('../../../../packages/ads-account/hooks/usePlatformOptions');

describe('AdAccountSelect', () => {
  const mockUseWorkspace = useWorkspace as jest.Mock;
  const mockUsePlatformOptions = usePlatformOptions as jest.Mock;

  const AdAccountSelect = (props: any) => withMockedProviders(<ActualAdAccountSelect {...props} />);

  beforeEach(() => {
    mockUseWorkspace.mockReturnValue([{ adsAccount: [] }]);
    mockUsePlatformOptions.mockReturnValue([]);
  });

  it('should render with no value by default', () => {
    render(<AdAccountSelect adAccounts={[]} />);

    act(() => {
      screen.getByRole('button').click();
    });

    expect(screen.getByText('No value')).toBeInTheDocument();
    expect(screen.getByText('No ad accounts found')).toBeInTheDocument();
  });

  it('should render by default with supplied value', () => {
    const adAccounts = [
      { id: '1', adsAccountName: 'Account A', type: 'facebook' },
      { id: '2', adsAccountName: 'Account B', type: 'google' }
    ];
    const platformOptions = [
      { value: 'facebook', label: 'Facebook', imgSrc: 'facebook.png' },
      { value: 'google', label: 'Google', imgSrc: 'google.png' }
    ];

    mockUsePlatformOptions.mockReturnValue(platformOptions);

    render(<AdAccountSelect adAccounts={adAccounts} value={'1'} />);

    expect(screen.getByText('Account A')).toBeInTheDocument();
  });

  it('should render with supplied ad accounts by adAccounts', async () => {
    const adAccounts = [
      { id: '1', adsAccountName: 'Account A', type: 'facebook' },
      { id: '2', adsAccountName: 'Account B', type: 'google' }
    ];
    const platformOptions = [
      { value: 'facebook', label: 'Facebook', imgSrc: 'facebook.png' },
      { value: 'google', label: 'Google', imgSrc: 'google.png' }
    ];

    mockUsePlatformOptions.mockReturnValue(platformOptions);

    render(<AdAccountSelect adAccounts={adAccounts} />);

    act(() => {
      screen.getByRole('button').click();
    });

    expect(screen.getByText('Account A')).toBeInTheDocument();
    expect(screen.getByText('Account B')).toBeInTheDocument();
  });

  it('should generate accountOptions from workspace adsAccount', () => {
    const workspaceAdsAccount = [{ id: '3', adsAccountName: 'Workspace Account', type: 'twitter' }];
    const platformOptions = [{ value: 'twitter', label: 'Twitter', imgSrc: 'twitter.png' }];

    mockUseWorkspace.mockReturnValue([{ adsAccount: workspaceAdsAccount }]);
    mockUsePlatformOptions.mockReturnValue(platformOptions);

    render(<AdAccountSelect />);

    act(() => {
      screen.getByRole('button').click();
    });

    expect(screen.getByText('Workspace Account')).toBeInTheDocument();
  });

  it('should sort accountOptions alphabetically by adsAccountName', () => {
    const adAccounts = [
      { id: '1', adsAccountName: 'B Account', type: 'facebook' },
      { id: '2', adsAccountName: 'A Account', type: 'google' }
    ];
    const platformOptions = [
      { value: 'facebook', label: 'Facebook', imgSrc: 'facebook.png' },
      { value: 'google', label: 'Google', imgSrc: 'google.png' }
    ];

    mockUsePlatformOptions.mockReturnValue(platformOptions);

    render(<AdAccountSelect adAccounts={adAccounts} />);

    act(() => {
      screen.getByRole('button').click();
    });

    const options = screen.getAllByRole('group');

    expect(options[0]).toHaveTextContent('A Account');
    expect(options[1]).toHaveTextContent('B Account');
  });
});
