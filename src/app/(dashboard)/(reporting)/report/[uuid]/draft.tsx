'use client';

import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { getContentItemsQueryKey } from '#/packages/content-item/queries/useContentItemsQuery';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { DashboardReportContent } from './content';

export const DashboardReportDraft = ({
  parentId,
  childIdAfter,
  latestSelectedAdsAccountId
}: {
  parentId: string;
  childIdAfter?: string;
  latestSelectedAdsAccountId?: string;
}) => {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();
  const { contentItemsMap } = useContentItems();
  const parent = contentItemsMap.get(parentId);

  useEffect(() => {
    if (!workspaceId) return;

    const tempId = 'draft';
    const item = {
      id: tempId,
      parentId,

      name: 'Draft',
      description: 'Draft',
      createdAt: Number(new Date().toISOString()),
      updatedAt: Number(new Date().toISOString()),
      deletedAt: null,
      children: [],
      workspaceId,
      specs: {},
      isRoot: false,
      isFolder: false,
      type: 'BREAKDOWN_REPORT',
      published: false,
      publicKey: null,
      isDraft: true
    };
    let updatedChildren: string[] = [];
    queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId), (input) => {
      if (input) {
        return [
          ...input.map((it) => {
            if (item.parentId === it.id) {
              updatedChildren = [...it.children];

              updatedChildren.push(tempId);

              return { ...it, children: updatedChildren };
            } else {
              return it;
            }
          }),
          { ...item, id: tempId } as ContentItem
        ];
      }
    });
  }, []);

  if (!parent) {
    return (
      <div className={'flex w-full h-full items-center justify-center'}>
        <EmptyScreen
          title={'Parent board not found'}
          subtitle={`Looks like this parent board doesn't exist or is no longer available.`}
          Icon={ExclamationTriangleIcon}
          buttonLabel={'Back to Home'}
          buttonProps={{ to: '/' }}
        />
      </div>
    );
  }

  return (
    <DashboardReportContent
      isLoading={false}
      report={{ id: 'draft' } as ContentItem}
      isDraft
      parentId={parentId}
      childIdAfter={childIdAfter}
      latestSelectedAdsAccountId={latestSelectedAdsAccountId}
    />
  );
};
