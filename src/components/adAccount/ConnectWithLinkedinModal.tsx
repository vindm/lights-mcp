'use client';
import { useQuery } from '@tanstack/react-query';
import React, { useMemo } from 'react';
import type { Control } from 'react-hook-form';
import type { AdAccount } from '#/src/components/adAccount/AdAccountsTable';
import {
  ConnectAdAccountsModal,
  ConnectAdAccountsModalProps
} from '#/src/components/adAccount/ConnectAdAccountsModal';
import type { AdAccountCredentials } from '#/src/hooks/useAdAccountConnect';

export interface LinkedinAdAccount extends AdAccount {
  accountId: string;
  accountStatus: string;
  name: string;
  type: string;
}

async function fetchAdAccounts(accessToken: string): Promise<LinkedinAdAccount[]> {
  try {
    const response = await fetch('/api/linkedin/rest/adAccounts?q=search', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Linkedin-Version': '202401'
      }
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    return data.data.elements.map((account: any) => ({
      accountId: account.id,
      accountStatus: account.status,
      name: account.name,
      type: 'LINKEDIN_ADS'
    }));
  } catch (error) {
    console.error('Error fetching LinkedIn ad accounts:', error);
    throw error;
  }
}

interface ConnectWithLinkedinModalProps extends Omit<ConnectAdAccountsModalProps, 'title'> {
  adCreds: AdAccountCredentials;
}

export function ConnectWithLinkedinModal(props: ConnectWithLinkedinModalProps) {
  const { adCreds, ...rest } = props;

  const { isLoading, data } = useQuery<LinkedinAdAccount[]>({
    queryKey: ['fetchLinkedinAccounts', adCreds.accessToken],
    queryFn: () => fetchAdAccounts(adCreds.accessToken ?? '')
  });

  const adAccounts = useMemo(() => {
    return (
      data?.map((account: LinkedinAdAccount) => ({
        ...account,
        ...adCreds
      })) || []
    );
  }, [data, adCreds]);

  return (
    <ConnectAdAccountsModal
      title={'Connect with LinkedIn'}
      adAccounts={adAccounts}
      isLoading={isLoading}
      {...rest}
    />
  );
}
