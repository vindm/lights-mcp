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

declare let FB: any;

export type ConnectMetaAdAccountRequest = Omit<ConnectAdAccountRequest, 'type' | 'accessToken'>;

interface ConnectWithFacebookModalProps extends Omit<ConnectAdAccountsModalProps, 'title'> {
  adCreds: AdAccountCredentials;
}

function fetchAdAccounts(): Promise<Omit<ConnectAdAccountRequest, 'accessToken'>[]> {
  return new Promise((resolve, reject) =>
    FB.api(
      '/me/adaccounts?fields=account_id,account_status,age,amount_spent,name',
      (response: any) => {
        if (response.error) {
          reject(response.error);
        } else {
          resolve(
            response.data.map((data: any) => ({
              accountId: data.account_id,
              name: data.name
            }))
          );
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

  const adAccounts = useMemo<ConnectAdAccountRequest[]>(() => {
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
      {...rest}
    />
  );
}
