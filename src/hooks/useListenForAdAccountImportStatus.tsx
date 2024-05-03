'use client';
import { useQueryClient } from '@tanstack/react-query/build/modern';
import { useEffect } from 'react';
import { getAdAccountsImportStatusQueryKey } from '#/src/api/workspace';
import pusher from '#/src/context/pusher';
import { getAdAccountsQueryKey } from '#/src/queries/useAdAccountsQuery';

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
