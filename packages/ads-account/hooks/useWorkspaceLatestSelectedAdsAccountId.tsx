import { startTransition, useCallback } from 'react';
import { setWorkspaceLatestSelectedAdsAccountIdAction } from '#/src/libs/session/workspace/setWorkspaceLatestSelectedAdsAccountIdAction';
import { updateWorkspacePreferencesAction } from '#/src/libs/session/workspace/workspacePreferences';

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

export const useWorkspaceLatestSelectedAdsAccountIds = () => {
  const setLatestSelectedAdsAccountIds: (adsAccountIds: string[]) => void = useCallback(
    (adsAccountIds: string[]) => {
      startTransition(async () => {
        await updateWorkspacePreferencesAction({
          adsAccountIds
        });
      });
    },
    []
  );

  return setLatestSelectedAdsAccountIds;
};
