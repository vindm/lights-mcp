'use client';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { Control, Controller } from 'react-hook-form';

import { Loader, Modal } from '#/packages/ui';
import AdAccountsTable, { AdAccount } from '#/src/components/adAccount/AdAccountsTable';
import { AdAccountCredentials } from '#/src/hooks/useAdAccountConnect';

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

interface ConnectWithLinkedinModalProps {
  show: boolean;
  setOpen: (open: boolean) => void;
  control: Control;
  adCreds: AdAccountCredentials;
}

export function ConnectWithLinkedinModal(props: ConnectWithLinkedinModalProps) {
  const { isLoading, isSuccess, data } = useQuery<LinkedinAdAccount[]>({
    queryKey: ['fetchLinkedinAccounts', props.adCreds.accessToken],
    queryFn: () => fetchAdAccounts(props.adCreds.accessToken ?? '')
  });

  const adAccounts = useMemo(() => {
    return (
      data?.map((account: LinkedinAdAccount) => ({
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
      title={'Connect with LinkedIn'}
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
