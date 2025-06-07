import { screen, waitFor } from '@testing-library/react';
import React, { act } from 'react';
import { Platform } from '#/packages/ads-account/constants/Platform';
import {
  PlatformOption,
  usePlatformOptions
} from '#/packages/ads-account/hooks/usePlatformOptions';
import { useWorkspaceLatestSelectedAdsAccountId } from '#/packages/ads-account/hooks/useWorkspaceLatestSelectedAdsAccountId';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { MetaLogo } from '#/packages/ui/src/icons/MetaLogo';
import { TikTokLogo } from '#/packages/ui/src/icons/TikTokLogo';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { render } from '#/src/utils/test-utils/render';
import { AdAccountSelect } from '../AdAccountSelect';

jest.mock('../../../../src/libs/session/workspace/useWorkspace');
jest.mock('../../../../packages/ads-account/hooks/usePlatformOptions');
jest.mock('../../../../packages/subscription/hooks/useSubscription');
jest.mock('../../../../packages/ads-account/hooks/useWorkspaceLatestSelectedAdsAccountId');

describe('AdAccountSelect', () => {
  const mockUseWorkspace = useWorkspace as jest.Mock;
  const mockUsePlatformOptions = usePlatformOptions as jest.Mock;
  const mockUseSubscription = useSubscription as jest.Mock;
  const mockUseWorkspaceLatestSelectedAdsAccountId =
    useWorkspaceLatestSelectedAdsAccountId as jest.Mock;

  const defaultAdAccounts = [
    { id: '1', adsAccountName: 'Account A', type: Platform.META },
    { id: '2', adsAccountName: 'Account B', type: Platform.TIKTOK }
  ] as AdsAccount[];

  const defaultPlatformOptions: PlatformOption[] = [
    {
      value: Platform.META,
      label: 'Meta - ',
      // @ts-expect-error - test
      imgSrc: () => MetaLogo({ 'data-testid': 'icon-meta' }),
      alpha: false,
      // @ts-expect-error - test
      Icon: () => MetaLogo({ 'data-testid': 'icon-meta' }),
      disabled: false
    },
    {
      value: Platform.TIKTOK,
      label: 'Tiktok - ',
      // @ts-expect-error - test
      imgSrc: () => TikTokLogo({ 'data-testid': 'icon-tiktok' }),
      alpha: false,
      // @ts-expect-error - test
      Icon: () => TikTokLogo({ 'data-testid': 'icon-tiktok' }),
      disabled: false
    }
  ];

  beforeEach(() => {
    mockUseWorkspace.mockReturnValue([{ adsAccount: [] }]);
    mockUsePlatformOptions.mockReturnValue(defaultPlatformOptions);
    mockUseSubscription.mockReturnValue({ subscription: { flags: { multiAccount: true } } });
    mockUseWorkspaceLatestSelectedAdsAccountId.mockReturnValue(jest.fn());
  });

  it('should render with no value by default', async () => {
    const { user } = render(<AdAccountSelect adsAccounts={[]} onChange={jest.fn()} />);

    await act(async () => {
      await user.click(screen.getByRole('button'));
    });

    expect(screen.getByText('Select ad account')).toBeInTheDocument();
    expect(screen.getByText('No ad accounts found')).toBeInTheDocument();
  });

  it('should render by default with supplied value', () => {
    render(<AdAccountSelect adsAccounts={defaultAdAccounts} value={['1']} onChange={jest.fn()} />);

    expect(screen.getByText('Account A')).toBeInTheDocument();
  });

  it('should render with supplied ad accounts by adAccounts', async () => {
    const { user } = render(
      <AdAccountSelect adsAccounts={defaultAdAccounts} onChange={jest.fn()} />
    );

    await act(async () => {
      await user.click(screen.getByRole('button'));
    });

    await waitFor(() => {
      expect(screen.getByText('Account A')).toBeInTheDocument();
      expect(screen.getByText('Account B')).toBeInTheDocument();
    });
  });

  it('should generate accountOptions from workspace adsAccount', async () => {
    const workspaceAdsAccount = [
      { id: '3', adsAccountName: 'Workspace Account', type: Platform.TIKTOK }
    ] as AdsAccount[];
    const platformOptions: PlatformOption[] = [
      {
        value: Platform.TIKTOK,
        label: 'Tiktok',
        imgSrc: TikTokLogo,
        alpha: false,
        Icon: TikTokLogo,
        disabled: false
      }
    ];

    mockUseWorkspace.mockReturnValue([{ adsAccount: workspaceAdsAccount }]);
    mockUsePlatformOptions.mockReturnValue(platformOptions);

    const { user } = render(<AdAccountSelect onChange={jest.fn()} />);

    await act(async () => {
      await user.click(screen.getByRole('button'));
    });

    await waitFor(() => {
      expect(screen.getByText('Workspace Account')).toBeInTheDocument();
    });
  });

  it('should sort accountOptions alphabetically by adsAccountName', async () => {
    const { user } = render(
      <AdAccountSelect adsAccounts={defaultAdAccounts} onChange={jest.fn()} />
    );

    await act(async () => {
      await user.click(screen.getByRole('button'));
    });

    const options = screen.getAllByRole('group');

    expect(options[0]).toHaveTextContent('Meta - Account A');
    expect(options[1]).toHaveTextContent('Tiktok - Account B');
  });

  it('should call onChange normally', async () => {
    const onChange = jest.fn();
    const { user } = render(
      <AdAccountSelect adsAccounts={defaultAdAccounts} onChange={onChange} />
    );

    await act(async () => {
      await user.click(screen.getByRole('button'));
    });

    await waitFor(() => {
      expect(screen.getByText('Account A')).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByText('Account A'));
    });

    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith(['1']);
    });
  });

  it('should allow multiple selection when superads.adaccounts.multiple is true', async () => {
    const onChange = jest.fn();
    const { user, rerender } = render(
      <AdAccountSelect adsAccounts={defaultAdAccounts} onChange={onChange} value={[]} />,
      {
        flags: {
          'superads.adaccounts.multiple': true
        }
      }
    );

    await act(async () => {
      await user.click(screen.getByRole('button'));
    });

    await waitFor(() => {
      expect(screen.getByText('Multiple selection')).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole('switch', { name: 'Multiple selection' }));
    });

    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'Account A' }));
    });

    rerender(<AdAccountSelect adsAccounts={defaultAdAccounts} onChange={onChange} value={['1']} />);

    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'Account B' }));
    });

    rerender(
      <AdAccountSelect adsAccounts={defaultAdAccounts} onChange={onChange} value={['1', '2']} />
    );

    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith(['1', '2']);
    });
  });

  it.skip('should allow group-multiple selection when superads.adaccounts.multiple-group is true', async () => {
    const onChange = jest.fn();
    const adAccounts = [
      ...defaultAdAccounts,
      { id: '3', adsAccountName: 'Account C', type: Platform.META }
    ] as AdsAccount[];

    const { user, rerender } = render(
      <AdAccountSelect adsAccounts={adAccounts} onChange={onChange} />,
      {
        flags: {
          'superads.adaccounts.multiple': true
        }
      }
    );

    await act(async () => {
      await user.click(screen.getByRole('button'));
    });

    await waitFor(() => {
      expect(screen.getByLabelText('Select multiple')).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByLabelText('Select multiple'));
    });

    await act(async () => {
      await user.click(screen.getByText('Account A'));
    });

    rerender(<AdAccountSelect adsAccounts={adAccounts} onChange={onChange} value={['1']} />);

    await act(async () => {
      await user.click(screen.getByText('Account C'));
    });

    rerender(<AdAccountSelect adsAccounts={adAccounts} onChange={onChange} value={['1', '3']} />);

    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith(['1', '3'], ['1']);
    });
  });

  it('should display platform icons for ad accounts', async () => {
    const { user } = render(
      <AdAccountSelect adsAccounts={defaultAdAccounts} onChange={jest.fn()} />
    );

    await act(async () => {
      await user.click(screen.getByRole('button'));
    });

    expect(screen.getByTestId('icon-meta')).toBeInTheDocument();
    expect(screen.getByTestId('icon-tiktok')).toBeInTheDocument();
  });

  it('should display search field when there are more than 5 ad accounts', async () => {
    const manyAdAccounts = Array(6)
      .fill(defaultAdAccounts[0])
      .map((acc, index) => ({
        ...acc,
        id: `${index + 1}`,
        adsAccountName: `Account ${index + 1}`
      }));

    const { user } = render(<AdAccountSelect adsAccounts={manyAdAccounts} onChange={jest.fn()} />);

    await act(async () => {
      await user.click(screen.getByRole('button'));
    });

    expect(screen.getByPlaceholderText('Search ad account...')).toBeInTheDocument();
  });
});
