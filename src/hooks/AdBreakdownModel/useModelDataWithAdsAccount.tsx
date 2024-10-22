import { useMemo } from 'react';

export const useModelDataWithAdsAccount = (props) => {
  const { modelData: initialModelData, allAdsAccounts } = props;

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
      finalData.config.adsAccountIds = allAdsAccounts?.[0]?.id ? [allAdsAccounts?.[0]?.id] : [];
    }

    if (finalData.config?.adsAccountId) {
      finalData.config.adsAccountId = undefined;
    }

    return finalData;
  }, [initialModelData, allAdsAccounts]);
};
