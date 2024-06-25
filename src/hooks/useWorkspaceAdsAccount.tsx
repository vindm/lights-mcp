import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { AdsAccount } from '#/src/types/AdsAccount';

export const useWorkspaceAdsAccount = (
  adsAccountId?: AdsAccount['adsAccountId']
): AdsAccount | undefined => {
  const [workspace] = useWorkspace();

  return adsAccountId && workspace?.adsAccount?.find((acc) => acc.id === adsAccountId);
};
