import React from 'react';
import { Control, Controller } from 'react-hook-form';
import { Alert, Button, Loader, Modal } from '#/packages/ui';
import AdAccountsTable, { AdAccount } from '#/src/components/adAccount/AdAccountsTable';

export interface ConnectAdAccountsModalProps {
  adAccounts?: AdAccount[];
  control: Control;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  show: boolean;
  isLoading?: boolean;
  setOpen: (isOpen: boolean) => void;
  reconnect: () => void;
}

export function ConnectAdAccountsModal(props: ConnectAdAccountsModalProps) {
  const {
    adAccounts,
    title,
    subtitle = 'Choose accounts you want Superads to access.',
    show,
    setOpen,
    reconnect,
    control,
    isLoading
  } = props;

  return (
    <Modal size={'xl'} show={show} title={title} subtitle={subtitle} onClose={() => setOpen(false)}>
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
          <Controller
            render={({ field, fieldState }) => (
              <AdAccountsTable
                adAccounts={adAccounts}
                setOpen={setOpen}
                field={field}
                fieldState={fieldState}
              />
            )}
            name='adAccounts'
            control={control}
            rules={{
              validate: (value) => value?.length > 0 || 'Please select at least one ad account'
            }}
          />
        ) : null}
      </div>
    </Modal>
  );
}
