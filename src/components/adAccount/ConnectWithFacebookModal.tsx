'use client';
import { useQuery } from '@tanstack/react-query';
import React, { useMemo } from 'react';
import { Control } from 'react-hook-form';
import { AdAccount } from '#/src/components/adAccount/AdAccountsTable';
import {
  ConnectAdAccountsModal,
  ConnectAdAccountsModalProps
} from '#/src/components/adAccount/ConnectAdAccountsModal';
import { AdAccountCredentials } from '#/src/hooks/useAdAccountConnect';

declare let FB: any;

export interface FacebookAdAccount extends AdAccount {
  accountId: string;
  accountStatus: string;
  age: number;
  amountSpent: number;
  business: string;
  businessName: string;
  name: string;
  type: string;
}

function fetchAdAccounts(): Promise<FacebookAdAccount[]> {
  return new Promise((resolve, reject) =>
    FB.api(
      '/me/adaccounts?fields=account_id,account_status,age,amount_spent,name',
      (response: any) => {
        console.log(response);
        if (response.error) {
          reject(response.error);
        } else {
          resolve(
            response.data.map((data: any) => ({
              accountId: data.account_id,
              accountStatus: data.account_status,
              age: data.age,
              amountSpent: data.amount_spent,
              business: data.business,
              businessName: data.business_name,
              name: data.name,
              type: 'META'
            }))
          );
        }
      }
    )
  );
}

interface ConnectWithFacebookModalProps extends Omit<ConnectAdAccountsModalProps, 'title'> {
  adCreds: AdAccountCredentials;
}

export function ConnectWithFacebookModal(props: ConnectWithFacebookModalProps) {
  const { adCreds, ...rest } = props;

  const { isLoading, data } = useQuery({
    queryKey: ['fetchFacebookPages'],
    queryFn: fetchAdAccounts
  });

  const adAccounts = useMemo(() => {
    return (
      data?.map((account: FacebookAdAccount) => ({
        ...account,
        ...props.adCreds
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
