'use client';
import { useQuery } from '@tanstack/react-query';
import React, { useMemo } from 'react';
import type { AdAccount } from '#/src/components/adAccount/AdAccountsTable';
import {
  ConnectAdAccountsModal,
  ConnectAdAccountsModalProps
} from '#/src/components/adAccount/ConnectAdAccountsModal';
import type { AdAccountCredentials } from '#/src/hooks/useAdAccountConnect';

export interface TiktokAdAccount extends AdAccount {
  accountId: string;
  name: string;
  type: string;
}

async function fetchTiktokAdAccounts(accessToken: string): Promise<TiktokAdAccount[]> {
  try {
    const [adAccountDataResponse, accountDataResponse] = await Promise.all([
      fetch('/api/tiktok/open_api/v1.3/oauth2/advertiser/get/', {
        method: 'GET',
        headers: {
          Authorization: accessToken
        }
      }),
      fetch('/api/tiktok/open_api/v1.3/user/info/', {
        method: 'GET',
        headers: {
          Authorization: accessToken
        }
      })
    ]);

    if (!adAccountDataResponse.ok || !accountDataResponse.ok) {
      throw new Error('Network response was not ok');
    }

    const adAccountData = await adAccountDataResponse.json();
    const accountData = await accountDataResponse.json();

    return adAccountData.data.list.map((account: any) => ({
      accountId: account.advertiser_id,
      userId: accountData.data.core_user_id,
      name: account.advertiser_name,
      type: 'TIKTOK_ADS'
    }));
  } catch (error) {
    console.error('Error fetching Tiktok ad accounts:', error);
    throw error;
  }
}

interface ConnectWithTiktokModalProps extends Omit<ConnectAdAccountsModalProps, 'title'> {
  adCreds: AdAccountCredentials;
}

export function ConnectWithTiktokModal(props: ConnectWithTiktokModalProps) {
  const { adCreds, ...rest } = props;

  const { isLoading, data } = useQuery<TiktokAdAccount[]>({
    queryKey: ['fetchTiktokAccounts', adCreds.accessToken],
    queryFn: () => fetchTiktokAdAccounts(adCreds.accessToken ?? '')
  });

  const adAccounts = useMemo(() => {
    return (
      data?.map((account: TiktokAdAccount) => ({
        ...account,
        ...adCreds
      })) || []
    );
  }, [data, adCreds]);

  return (
    <ConnectAdAccountsModal
      title={'Connect with Tiktok'}
      adAccounts={adAccounts}
      isLoading={isLoading}
      {...rest}
    />
  );
}
