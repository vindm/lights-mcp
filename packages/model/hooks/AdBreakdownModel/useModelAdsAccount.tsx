import { useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { getContentItemByPublicKeyQueryKey } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import {
  ContentItem,
  ContentItemByPublicKey,
  ContentItemPublicKey
} from '#/packages/content-item/types/ContentItem';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const useModelAdsAccounts = (
  id: ContentItem['id'] | ContentItemPublicKey,
  adsAccountIds?: AdsAccount['id'][]
): AdsAccount[] | undefined => {
  const queryClient = useQueryClient();
  const publicReport = queryClient.getQueryData<ContentItemByPublicKey>(
    getContentItemByPublicKeyQueryKey(id)
  );

  const [workspace] = useWorkspace();
  const workspaceAdsAccounts = useWorkspaceAdsAccount(adsAccountIds);

  return useMemo(
    () =>
      publicReport?.item?.published
        ? publicReport.adAccounts
        : workspaceAdsAccounts ||
          [...(workspace?.adsAccount || [])].sort((a, b) =>
            a.adsAccountName > b.adsAccountName ? 1 : -1
          ),
    [publicReport, workspaceAdsAccounts, workspace?.adsAccount]
  );
};
