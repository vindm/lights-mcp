import { useMemo } from 'react';
import { LATEST_SELECTED_ADS_ACCOUNT_ID } from '#/packages/ads-account/constants/latestSelectedAdsAccountId';
import { useLocalStorage } from '#/packages/ui';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const useModelDataWithAdsAccount = (props) => {
  const [workspace] = useWorkspace();
  const { modelData: initialModelData, allAdsAccounts } = props;
  const [latestSelectedAdsAccountId] = useLocalStorage<string | null>(
    `${LATEST_SELECTED_ADS_ACCOUNT_ID}-${workspace?.id}`,
    null
  );

  return useMemo(() => {
    const finalData = structuredClone(initialModelData || {});

    if (!finalData.config?.adsAccountIds) {
      finalData.config = {
        ...(finalData.config || {}),
        adsAccountIds: [initialModelData?.config?.adsAccountId].filter((id) =>
          allAdsAccounts?.some((acc) => acc.id === id)
        )
      };
    }

    finalData.config.adsAccountIds = finalData.config.adsAccountIds.filter((id) =>
      allAdsAccounts?.some((acc) => acc.id === id)
    );

    if (!finalData.config.adsAccountIds.length) {
      finalData.config.adsAccountIds = [
        latestSelectedAdsAccountId ?? allAdsAccounts?.[0]?.id
      ].filter(Boolean);
    }

    if (finalData.config?.adsAccountId) {
      finalData.config.adsAccountId = undefined;
    }

    return finalData;
  }, [initialModelData, allAdsAccounts, latestSelectedAdsAccountId]);
};
