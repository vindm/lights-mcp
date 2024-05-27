'use client';
import { useQuery } from '@tanstack/react-query';
import React, { useMemo } from 'react';
import { ConnectAdAccountRequest } from '#/src/api/workspace';
import {
  ConnectAdAccountsModal,
  ConnectAdAccountsModalProps
} from '#/src/components/adAccount/ConnectAdAccountsModal';
import { Platform } from '#/src/constants/Platform';
import type { AdAccountCredentials } from '#/src/hooks/useAdAccountConnect';

export type ConnectTiktokAdAccountRequest = Omit<ConnectAdAccountRequest, 'type' | 'accessToken'>;

interface ConnectWithTiktokModalProps extends Omit<ConnectAdAccountsModalProps, 'title'> {
  adCreds: AdAccountCredentials;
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

    return adAccountData.data.list.map((account: any) => ({
      accountId: account.advertiser_id,
      name: account.advertiser_name,
      currency: account.currency
    }));
  } catch (error) {
    console.error('Error fetching Tiktok ad accounts:', error);
    throw error;
  }
}

export function ConnectWithTiktokModal(props: ConnectWithTiktokModalProps) {
  const { adCreds, ...rest } = props;

  const { isLoading, data } = useQuery<ConnectTiktokAdAccountRequest[]>({
    queryKey: ['fetchTiktokAccounts', adCreds.accessToken],
    queryFn: () => fetchTiktokAdAccounts(adCreds.accessToken ?? '')
  });

  const adAccounts = useMemo<ConnectAdAccountRequest[]>(() => {
    return (
      data?.map((account) => ({
        ...account,
        accessToken: adCreds.accessToken,
        type: Platform.TIKTOK
      })) || []
    );
  }, [data, adCreds]);

  return (
    <ConnectAdAccountsModal
      title={'Connect with TikTok'}
      adAccounts={adAccounts}
      isLoading={isLoading}
      {...rest}
    />
  );
}
