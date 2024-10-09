import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const useWorkspaceAdsAccount = (
  adsAccountId?: AdsAccount['adsAccountId']
): AdsAccount | undefined => {
  const [workspace] = useWorkspace();

  if (!adsAccountId) {
    return undefined;
  }

  return workspace?.adsAccount?.find((acc) => acc.id === adsAccountId);
};
