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

export type ConnectLinkedinAdAccountRequest = Omit<
  WorkspaceAdAccountRequest,
  'type' | 'accessToken'
>;

interface ConnectWithLinkedinModalProps extends Omit<ConnectAdAccountsModalProps, 'title'> {
  adCreds: AdAccountCredentials;
  connectedAccounts?: AdsAccount[];
}

async function fetchAdAccounts(accessToken: string): Promise<ConnectLinkedinAdAccountRequest[]> {
  try {
    const response = await fetch('/api/linkedin/rest/adAccounts?q=search', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Linkedin-Version': '202501'
      }
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    return data.data.elements.map((account: any) => ({
      accountId: account.id,
      name: account.name,
      currency: account.currency
    }));
  } catch (error) {
    console.error('Error fetching LinkedIn ad accounts:', error);
    throw error;
  }
}

export function ConnectWithLinkedinModal(props: ConnectWithLinkedinModalProps) {
  const { adCreds, connectedAccounts, reconnect, ...rest } = props;

  const { isLoading, data } = useQuery<ConnectLinkedinAdAccountRequest[]>({
    queryKey: ['fetchLinkedinAccounts', adCreds.accessToken],
    queryFn: () => fetchAdAccounts(adCreds.accessToken ?? '')
  });

  const adAccounts = useMemo<WorkspaceAdAccountRequest[]>(() => {
    return (
      data
        ?.map((account) => ({
          ...account,
          accessToken: adCreds.accessToken,
          refreshToken: adCreds.refreshToken,
          type: Platform.LINKEDIN
        }))
        .filter(
          (account) =>
            !connectedAccounts?.some(
              (connectedAccount) => connectedAccount.adsAccountId === account.accountId
            )
        ) || []
    );
  }, [data, adCreds, connectedAccounts]);

  const handleReconnect = async () => {
    // Revoking the token is needed to not auto-connect to the previously connected account.
    // It's not documented, but I've found this: https://stackoverflow.com/a/64935226/7211294
    const response = await fetch('/api/linkedin/revoke', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ token: adCreds.accessToken })
    });

    const data = await response.json();

    if (response.ok) {
      reconnect();
    } else {
      console.error('Error revoking LinkedIn token:', data);
    }
  };

  return (
    <ConnectAdAccountsModal
      title={'Connect with LinkedIn'}
      adAccounts={adAccounts}
      isLoading={isLoading}
      reconnect={handleReconnect}
      {...rest}
    />
  );
}
