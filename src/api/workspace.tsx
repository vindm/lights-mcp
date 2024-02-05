import { useEffect } from 'react';
import httpClient from './backendHttpClient';
import { AdsAccount, Workspace } from '../types/Workspace';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useWorkspace } from '../context/session/hooks/useWorkspace';
import pusher from '#/src/context/pusher';
import { getAdAccountsQueryKey } from '#/src/queries/useAdAccountsQuery';

export function createWorkspace(data: any): Promise<any> {
  return httpClient.post('/workspace', data);
}

interface ReconnectAdAccountRequest {
  workspaceId: string;
  accountId: string;
  accessToken: string;
}

export function reauthenticateAdAccount(req: ReconnectAdAccountRequest): Promise<Workspace> {
  return httpClient.post<Workspace>(`/workspace/${req.workspaceId}/ad-account/reauthenticate`, req);
}

export function useGetAdAccountsImportStatus() {
  const workspaceId = useWorkspace()[0]?.id;
  const queryKey = ['getAdAccountsWithImportStatus', workspaceId];
  const query = useQuery({
    queryKey,
    queryFn: ({ queryKey }) =>
      httpClient.get<any[]>(`/workspace/${queryKey[1]}/ad-account/import-status`),
    enabled: Boolean(workspaceId)
  });
  useListenForAdAccountImportStatus(queryKey, query.data);
  return query;
}

export function useListenForAdAccountImportStatus(queryKey: any[], adAccounts?: any[]) {
  const queryClient = useQueryClient();
  return useEffect(() => {
    const channels = (adAccounts || [])
      .map((it) => it.importResult.workflowId)
      .map((workflowId) => {
        const channel = pusher.subscribe(workflowId);
        const unsubscribe = () => {
          channel.unbind('job.status');
          pusher.unsubscribe(workflowId);
        };
        channel.bind('job.status', (importResult: any) => {
          queryClient.setQueryData(queryKey, (oldAdAccounts: any[] | undefined) =>
            oldAdAccounts?.map((it) => {
              if (it.importResult.workflowId == workflowId) {
                return { ...it, importResult };
              }
              return it;
            })
          );
        });

        return unsubscribe;
      });

    return () => channels.forEach((unsubscribe) => unsubscribe());
  }, [adAccounts]);
}

export function useSyncAdAccounts() {
  const workspaceId = useWorkspace()[0]?.id;
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (form: { adAccounts: Array<any> }): Promise<Array<any>> => {
      return httpClient.post(`/workspace/${workspaceId}/ad-account/sync`, form);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAdAccountsQueryKey(workspaceId!) });
    }
  });
}

export function useTriggerAdAccountsJob() {
  const workspaceId = useWorkspace()[0]?.id;

  return useMutation({
    mutationFn: (adAccount: AdsAccount): Promise<Array<any>> => {
      return httpClient.post(
        `/workspace/${workspaceId}/ad-account/${adAccount.id}/trigger-job`,
        {}
      );
    }
  });
}
