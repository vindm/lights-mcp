import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { PaginationMeta } from '#/packages/answer/types/PaginationMeta';
import { getContentItemByPublicKeyQueryKey } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import { getContentItemQueryKey } from '#/packages/content-item/queries/useContentItemQuery';
import { AdBreakdownModel, DynamicAdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import httpClient from '#/src/libs/api/backendHttpClient';

type PaginationMetaQueryPropsBase = {
  isPublic?: boolean;
  enabled?: boolean;
  requestData?: DynamicAdBreakdownSpecs;
};

export type PaginationMetaQueryProps = PaginationMetaQueryPropsBase & {
  reportId: AdBreakdownModel['id']; // Explicitly stating that reportId should not be provided
};

export const usePaginationMetaQuery = (props: PaginationMetaQueryProps) => {
  const { isPublic, enabled = true, requestData, reportId } = props;

  const q = useQueryClient();
  const report = q.getQueryData(
    isPublic ? getContentItemByPublicKeyQueryKey(reportId) : getContentItemQueryKey(reportId)
  );

  return useQuery<PaginationMeta>({
    queryKey: ['pagination-meta', reportId, requestData, isPublic, report?.specs?.config?.filters],
    queryFn: ({ queryKey }) => {
      return httpClient.post(
        queryKey[3]
          ? `/content-item/public-key/${queryKey[1]}/pagination-meta`
          : `/content-item/${queryKey[1]}/pagination-meta`,
        queryKey[2]
      );
    },
    enabled: Boolean(reportId) && enabled,
    placeholderData: keepPreviousData
  });
};
