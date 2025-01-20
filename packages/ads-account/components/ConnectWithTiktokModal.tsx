'use client';
import { useQuery } from '@tanstack/react-query';
import React, { useMemo } from 'react';
import {
  ConnectAdAccountsModal,
  ConnectAdAccountsModalProps
} from '#/packages/ads-account/components/ConnectAdAccountsModal';
import { Platform } from '#/packages/ads-account/constants/Platform';
import type { AdAccountCredentials } from '#/packages/ads-account/hooks/useAdAccountConnect';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';
import { AdsAccount } from '../types/AdsAccount';

export type ConnectTiktokAdAccountRequest = Omit<WorkspaceAdAccountRequest, 'type' | 'accessToken'>;

interface ConnectWithTiktokModalProps extends Omit<ConnectAdAccountsModalProps, 'title'> {
  adCreds: AdAccountCredentials;
  connectedAccounts?: AdsAccount[];
}

async function fetchTiktokAdAccounts(
  accessToken: string
): Promise<ConnectTiktokAdAccountRequest[]> {
  try {
    const adAccountDataResponse = await fetch('/api/tiktok/open_api/v1.3/oauth2/advertiser/get/', {
      method: 'GET',
      headers: {
        Authorization: accessToken
      }
    });

    if (!adAccountDataResponse.ok) {
      throw new Error('Network response was not ok');
    }

    const adAccountData = await adAccountDataResponse.json();

    const advertiser_ids = JSON.stringify(adAccountData.data.list.map((i) => i.advertiser_id));
    const fields = JSON.stringify(['timezone', 'currency', 'create_time']);
    const accountsExtraRequest = await fetch(
      `/api/tiktok/open_api/v1.3/advertiser/info/?advertiser_ids=${advertiser_ids}&fields=${fields}`,
      {
        method: 'GET',
        headers: {
          Authorization: accessToken
        }
      }
    );
    const accountsExtra = await accountsExtraRequest.json();

    return adAccountData.data.list.map((account: any, i) => ({
      accountId: account.advertiser_id,
      name: account.advertiser_name,
      ...accountsExtra.data.list[i]
    }));
  } catch (error) {
    console.error('Error fetching Tiktok ad accounts:', error);
    throw error;
  }
}

export function ConnectWithTiktokModal(props: ConnectWithTiktokModalProps) {
  const { adCreds, connectedAccounts, ...rest } = props;

  const { isLoading, data } = useQuery<ConnectTiktokAdAccountRequest[]>({
    queryKey: ['fetchTiktokAccounts', adCreds.accessToken],
    queryFn: () => fetchTiktokAdAccounts(adCreds.accessToken ?? '')
  });

  const adAccounts = useMemo<WorkspaceAdAccountRequest[]>(() => {
    return (
      data
        ?.map((account) => ({
          ...account,
          accessToken: adCreds.accessToken,
          type: Platform.TIKTOK
        }))
        .filter(
          (account) =>
            !connectedAccounts?.some(
              (connectedAccount) => connectedAccount.adsAccountId === account.accountId
            )
        ) || []
    );
  }, [data, adCreds, connectedAccounts]);

  return (
    <ConnectAdAccountsModal
      title={'Connect with TikTok'}
      adAccounts={adAccounts}
      isLoading={isLoading}
      {...rest}
    />
  );
}
