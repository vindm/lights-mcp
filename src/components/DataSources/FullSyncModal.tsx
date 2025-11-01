import React, { useCallback } from 'react';
import { toast } from 'react-toastify';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { Button, Modal } from '#/packages/ui';
import { useFullSyncTriggerAdAccountsJobMutation } from '#/packages/workspace/queries/useFullSyncTriggerAdAccountsJobMutation';

export const FullSyncModal: React.FC<{
  adsAccount: AdsAccount;
  onClose: () => void;
}> = (props) => {
  const { adsAccount, onClose } = props;

  const fullSyncTriggerJob = useFullSyncTriggerAdAccountsJobMutation();
  const analytics = useAnalytics();

  const handleDisconnect = useCallback(async () => {
    await fullSyncTriggerJob
      .mutateAsync(adsAccount)
      .then(async () => {
        onClose();
        await analytics.track('adAccount.manual-full-sync');
        toast.success('Full sync started');
      })
      .catch(async () => {
        await analytics.track('adAccount.manual-full-sync.error');
        toast.error('Failed to run full sync');
      });
  }, [adsAccount, analytics, fullSyncTriggerJob, onClose]);

  return (
    <Modal show={true} onClose={onClose} title={'Full history sync'}>
      <p className='text-sm'>
        Only run a full sync if you've edited ads in campaigns older than 10 days. The process can
        take up to 24 hours, and some data from{' '}
        <span className={'font-medium'}>{adsAccount.adsAccountName}</span> may be temporarily
        unavailable while syncing.
      </p>

      <div className='flex justify-end mt-8 gap-2'>
        <Button size='md' color='default' type='button' onClick={onClose}>
          Cancel
        </Button>
        <Button
          size='md'
          color='primary'
          isLoading={fullSyncTriggerJob.isPending}
          onClick={() => handleDisconnect()}
        >
          {fullSyncTriggerJob.isPending ? 'Starting full history sync...' : 'Run full history sync'}
        </Button>
      </div>
    </Modal>
  );
};
