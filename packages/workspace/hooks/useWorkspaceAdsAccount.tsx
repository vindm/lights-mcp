import { useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const useWorkspaceAdsAccount = (
  adsAccountIds?: AdsAccount['id'] | AdsAccount['id'][]
): AdsAccount[] | undefined => {
  const [workspace] = useWorkspace();

  return useMemo(() => {
    const ids = (
      Array.isArray(adsAccountIds) ? adsAccountIds : [adsAccountIds].filter(Boolean)
    ) as AdsAccount['id'][];
    const accs =
      adsAccountIds &&
      workspace?.adsAccount?.filter(
        (acc) => ids.includes(acc.id) || ids.includes(acc.adsAccountId)
      );

    return accs?.length ? accs : undefined;
  }, [workspace?.adsAccount, adsAccountIds]);
};
