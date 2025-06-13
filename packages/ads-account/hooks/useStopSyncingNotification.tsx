import { useEffect } from 'react';
import userflow from 'userflow.js';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { WE_STOPPED_SYNCING_YOUR_DATA } from '#/src/libs/userflow/userflowConfig';

const STOP_SYNCING_THRESHOLD = 2; // In months
const TWO_MONTHS_AGO = Date.now() - STOP_SYNCING_THRESHOLD * 30 * 24 * 60 * 60 * 1000;

export const useStopSyncingNotification = () => {
  const workspace = useWorkspace()[0];
  const data = workspace?.adsAccount;

  useEffect(() => {
    if (!data || data.length === 0) {
      return;
    }

    const allAccountsOlderThanTwoMonths = data.every((account) => {
      const updatedAtMs = account.updatedAt * 1000;

      return updatedAtMs < TWO_MONTHS_AGO;
    });

    if (allAccountsOlderThanTwoMonths) {
      userflow.start(WE_STOPPED_SYNCING_YOUR_DATA);
    }
  }, [data]);
};
