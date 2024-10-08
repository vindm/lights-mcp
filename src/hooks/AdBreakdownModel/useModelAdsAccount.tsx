import { useQueryClient } from '@tanstack/react-query';
import { getContentItemByPublicKeyQueryKey } from '#/packages/content-items/queries/useContentItemByPublicKeyQuery';
import {
  ContentItem,
  ContentItemByPublicKey,
  ContentItemPublicKey
} from '#/packages/content-items/types/ContentItem';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';

export const useModelAdsAccount = (
  id: ContentItem['id'] | ContentItemPublicKey,
  modelData: Partial<AdBreakdownSpecs> | undefined
): AdsAccount | undefined => {
  const queryClient = useQueryClient();
  const publicReport = queryClient.getQueryData<ContentItemByPublicKey>(
    getContentItemByPublicKeyQueryKey(id)
  );

  const [workspace] = useWorkspace();
  const workspaceAdsAccount = useWorkspaceAdsAccount(modelData?.config?.adsAccountId);

  if (publicReport?.item?.published) {
    return publicReport.adAccounts?.[0] || publicReport.adAccount;
  }

  if (workspaceAdsAccount) {
    return workspaceAdsAccount;
  }

  return (
    [...(workspace?.adsAccount || [])].sort((a, b) =>
      a.adsAccountName > b.adsAccountName ? 1 : -1
    )[0] || undefined
  );
};
