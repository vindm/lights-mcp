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

declare let FB: any;

export type ConnectMetaAdAccountRequest = Omit<WorkspaceAdAccountRequest, 'type' | 'accessToken'>;

interface ConnectWithFacebookModalProps extends Omit<ConnectAdAccountsModalProps, 'title'> {
  adCreds: AdAccountCredentials;
}

function fetchAdAccounts(): Promise<ConnectMetaAdAccountRequest[]> {
  let results: ConnectMetaAdAccountRequest[] = [];

  const processPageResponse = async (response: {
    data: { account_id: string; name: string; currency: string }[];
    paging: { next?: string };
  }) => {
    results = [
      ...results,
      ...(response.data?.map((data: any) => ({
        accountId: data.account_id,
        name: data.name,
        currency: data.currency,
        accountStatus: data.account_status,
        amountSpent: parseFloat(data.amount_spent),
        age: data.age,
        otherFields: data
      })) || [])
    ];

    if (response.paging?.next) {
      await loadNextResults(response.paging.next);
    }
  };

  const loadNextResults = async (nextUrl: string) => {
    const resp = await fetch(nextUrl);
    const res = await resp.json();

    return processPageResponse(res);
  };

  return new Promise((resolve, reject) =>
    // Docs: https://developers.facebook.com/docs/marketing-api/reference/ad-account/#fields
    FB.api(
      '/me/adaccounts?fields=account_id,account_status,age,amount_spent,name,currency',
      async (response: any) => {
        if (response.error) {
          reject(response.error);
        } else {
          await processPageResponse(response);

          resolve(results);
        }
      }
    )
  );
}

export function ConnectWithFacebookModal(props: ConnectWithFacebookModalProps) {
  const { adCreds, ...rest } = props;

  const { isLoading, data } = useQuery<ConnectMetaAdAccountRequest[]>({
    queryKey: ['fetchFacebookPages', props.adCreds.accessToken],
    queryFn: fetchAdAccounts
  });

  const adAccounts = useMemo<WorkspaceAdAccountRequest[]>(() => {
    return (
      data?.map((account) => ({
        ...account,
        type: Platform.META,
        accessToken: props.adCreds.accessToken
      })) || []
    );
  }, [data, props.adCreds]);

  return (
    <ConnectAdAccountsModal
      title={'Connect with Facebook'}
      adAccounts={adAccounts}
      isLoading={isLoading}
      platform={Platform.META}
      {...rest}
    />
  );
}
