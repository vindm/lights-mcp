import React, { useCallback } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Button, Modal } from '#/packages/ui';
import { useDeleteAdAccounts } from '#/src/api/workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { AdsAccount } from '#/src/types/AdsAccount';

export const DeleteDataSourceModal: React.FC<{
  adsAccount: AdsAccount;
  onClose: () => void;
}> = (props) => {
  const { adsAccount, onClose } = props;

  const connectedAccounts = useWorkspace()[0]?.adsAccount;
  const syncAdAccount = useDeleteAdAccounts();
  const analytics = useAnalytics();

  const handleDisconnect = useCallback(async () => {
    await analytics.track('adAccount.disconnect');
    await syncAdAccount.mutateAsync(adsAccount);

    onClose();
  }, [adsAccount, connectedAccounts, onClose]);

  return (
    <Modal show={true} onClose={onClose} title={'Disconnect data source'}>
      <p>
        Are you sure you want to disconnect{' '}
        <span className={'font-medium'}>{adsAccount.adsAccountName}</span> data source?
      </p>

      <div className='flex justify-end mt-8 gap-2'>
        <Button
          size='md'
          color='secondary'
          isLoading={syncAdAccount.isPending}
          onClick={() => handleDisconnect()}
        >
          {syncAdAccount.isPending ? 'Disconnecting...' : 'Disconnect'}
        </Button>
        <Button size='md' color='default' type='button' onClick={onClose}>
          Cancel
        </Button>
      </div>
    </Modal>
  );
};
