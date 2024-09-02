import React from 'react';
import { Alert, Button, Loader, Modal } from '#/packages/ui';
import { ConnectAdAccountRequest } from '#/src/api/workspace';
import { AdAccountsTable, AdAccountsTableProps } from '#/src/components/adAccount/AdAccountsTable';
import { Platform } from '#/src/constants/Platform';

export interface ConnectAdAccountsModalProps {
  adAccounts?: ConnectAdAccountRequest[];
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  show: boolean;
  isLoading?: boolean;
  setOpen: (isOpen: boolean) => void;
  submit: AdAccountsTableProps['submit'];
  reconnect: () => void;
  platform?: Platform;
}

export function ConnectAdAccountsModal(props: ConnectAdAccountsModalProps) {
  const {
    adAccounts,
    submit,
    show,
    title,
    subtitle = 'Choose accounts you want SuperAds to access.',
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
              Sorry, we couldn't find any advertisement accounts associated with your account.
            </Alert>
            <div className={'flex justify-end'}>
              <Button
                color={'secondary'}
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
          <AdAccountsTable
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
