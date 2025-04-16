import React from 'react';
import {
  AdsAccountsTable,
  AdsAccountsTableProps
} from '#/packages/ads-account/components/AdsAccountsTable';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { Alert, Button, Loader, Modal } from '#/packages/ui';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';

export interface ConnectAdAccountsModalProps {
  adAccounts?: WorkspaceAdAccountRequest[];
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  show: boolean;
  isLoading?: boolean;
  setOpen: (isOpen: boolean) => void;
  submit: AdsAccountsTableProps['submit'];
  reconnect: () => void;
  platform?: Platform;
}

export function ConnectAdAccountsModal(props: ConnectAdAccountsModalProps) {
  const {
    adAccounts,
    submit,
    show,
    title,
    subtitle = 'Choose accounts you want Superads to access.',
    setOpen,
    reconnect,
    isLoading,
    platform
  } = props;

  return (
    <Modal
      size={'4xl'}
      show={show}
      title={title}
      subtitle={subtitle}
      onClose={() => setOpen(false)}
    >
      <div className='mt-2'>
        {isLoading && (
          <div className={'flex justify-center items-center p-6'}>
            <Loader />
          </div>
        )}
        {!isLoading && !adAccounts?.length ? (
          <div className={'space-y-6'}>
            <Alert>
              Sorry, we couldn't find any eligible advertisement accounts associated with your
              account or you already connected all the accounts.
            </Alert>
            <div className={'flex justify-end'}>
              <Button
                color={'primary'}
                onClick={() => {
                  setOpen(false);
                  reconnect();
                }}
              >
                Try another account
              </Button>
            </div>
          </div>
        ) : null}
        {adAccounts?.length ? (
          <AdsAccountsTable
            adAccounts={adAccounts}
            setOpen={setOpen}
            submit={submit}
            platform={platform}
          />
        ) : null}
      </div>
    </Modal>
  );
}
