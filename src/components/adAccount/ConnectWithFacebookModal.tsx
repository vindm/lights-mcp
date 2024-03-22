'use client';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { Control, Controller } from 'react-hook-form';

import { Loader, Modal } from '#/packages/ui';
import AdAccountsTable, { AdAccount } from '#/src/components/adAccount/AdAccountsTable';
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
        }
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
    )
  );
}

interface ConnectWithFacebookModalProps {
  show: boolean;
  setOpen: (open: boolean) => void;
  control: Control;
  adCreds: AdAccountCredentials;
}

export function ConnectWithFacebookModal(props: ConnectWithFacebookModalProps) {
  const { isLoading, isSuccess, data } = useQuery({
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
    <Modal
      size={'xl'}
      show={props.show}
      onClose={() => props.setOpen(false)}
      title={'Connect with Facebook'}
      subtitle={'Choose accounts you want Superads to access.'}
    >
      <div className='mt-2'>
        {isLoading && (
          <div className={'flex justify-center items-center p-6'}>
            <Loader />
          </div>
        )}
        {isSuccess && (
          <Controller
            render={({ field, fieldState }) => (
              <AdAccountsTable
                adAccounts={adAccounts}
                setOpen={props.setOpen}
                field={field}
                fieldState={fieldState}
              />
            )}
            name='adAccounts'
            control={props.control}
            rules={{
              validate: (value) => value?.length > 0 || 'Please select at least one ad account'
            }}
          />
        )}
      </div>
    </Modal>
  );
}
