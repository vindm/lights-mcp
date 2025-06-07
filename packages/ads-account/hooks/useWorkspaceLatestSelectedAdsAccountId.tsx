import { startTransition, useCallback } from 'react';
import { setWorkspaceLatestSelectedAdsAccountIdAction } from '#/src/libs/session/workspace/setWorkspaceLatestSelectedAdsAccountIdAction';

export const useWorkspaceLatestSelectedAdsAccountId = () => {
  const setLatestSelectedAdsAccountId: (adsAccountId: string) => void = useCallback(
    (adsAccountId: string) => {
      startTransition(async () => {
        await setWorkspaceLatestSelectedAdsAccountIdAction({
          latestSelectedAdsAccountId: adsAccountId
        });
      });
    },
    []
  );

  return setLatestSelectedAdsAccountId;
};
