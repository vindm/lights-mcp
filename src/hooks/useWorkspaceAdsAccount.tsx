import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { AdsAccount } from '#/src/types/AdsAccount';

export const useWorkspaceAdsAccount = (
  adsAccountId?: AdsAccount['adsAccountId']
): AdsAccount | undefined => {
  const [workspace] = useWorkspace();

  if (!adsAccountId) {
    return undefined;
  }

  return workspace?.adsAccount?.find((acc) => acc.id === adsAccountId);
};
