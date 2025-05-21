'use client';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { getAdAccountsImportStatusQueryKey } from '#/packages/workspace/queries/useAdAccountsImportStatusQuery';
import { getAdAccountsQueryKey } from '#/packages/workspace/queries/useWorkspaceQuery';
import pusher from '#/src/libs/pusher/pusher';

export function useListenForAdAccountImportStatus(workspaceId?: string, adAccounts?: any[]) {
  const queryClient = useQueryClient();
  return useEffect(() => {
    const channels = (adAccounts || []).map((it) => {
      const workflowId = it.importResult.workflowId;
      const channel = pusher.subscribe(workflowId);
      const unsubscribe = () => {
        channel.unbind('job.status');
        pusher.unsubscribe(workflowId);
      };
      channel.bind('job.status', (importResult: any) => {
        queryClient.setQueryData(
          getAdAccountsImportStatusQueryKey(workspaceId),
          (oldAdAccounts: any[] | undefined) =>
            oldAdAccounts?.map((it) => {
              if (it.importResult.workflowId == workflowId) {
                return { ...it, importResult };
              }
              return it;
            })
        );
        if (importResult.completed) {
          queryClient.invalidateQueries({
            queryKey: getAdAccountsQueryKey(workspaceId)
          });
        }
      });

      return unsubscribe;
    });

    return () => channels.forEach((unsubscribe) => unsubscribe());
  }, [adAccounts]);
}
