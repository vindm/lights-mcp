import React, { useCallback } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { Button, Modal } from '#/packages/ui';
import { useDeleteAdAccountsMutation } from '#/packages/workspace/queries/useDeleteAdAccountsMutation';

export const DeleteDataSourceModal: React.FC<{
  adsAccount: AdsAccount;
  onClose: () => void;
}> = (props) => {
  const { adsAccount, onClose } = props;

  const syncAdAccount = useDeleteAdAccountsMutation();
  const analytics = useAnalytics();

  const handleDisconnect = useCallback(async () => {
    try {
      await syncAdAccount.mutateAsync(adsAccount);

      onClose();

      await analytics.track('adAccount.disconnect');
    } catch (error) {
      console.error('Error disconnecting data source:', error);
    }
  }, [adsAccount, analytics, onClose, syncAdAccount]);

  return (
    <Modal show={true} onClose={onClose} title={'Disconnect data source'}>
      <p className='text-sm'>
        Are you sure you want to disconnect{' '}
        <span className={'font-medium'}>{adsAccount.adsAccountName}</span> data source?
      </p>

      <div className='flex justify-end mt-8 gap-2'>
        <Button size='md' color='default' type='button' onClick={onClose}>
          Cancel
        </Button>
        <Button
          size='md'
          color='destructive'
          isLoading={syncAdAccount?.isPending}
          onClick={() => handleDisconnect()}
        >
          {syncAdAccount.isPending ? 'Disconnecting...' : 'Disconnect'}
        </Button>
      </div>
    </Modal>
  );
};
