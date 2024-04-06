import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import pusher from '#/src/context/pusher';
import { getAdAccountsQueryKey } from '#/src/queries/useAdAccountsQuery';
import httpClient from './backendHttpClient';
import { useWorkspace } from '../context/session/hooks/useWorkspace';
import { AdsAccount, Workspace } from '../types/Workspace';

export function createWorkspace(data: any): Promise<any> {
  return httpClient.post('/workspace', data);
}

interface ReconnectAdAccountRequest {
  workspaceId: string;
  accountId: string;
  accessToken: string;
}

export interface ConnectAdAccountRequest {
  type: AdsAccount['type'];
  accountId: string;
  name: string;
  accessToken: string;
}

export const getAdAccountsImportStatusQueryKey = (workspaceId?: string) => [
  'getAdAccountsWithImportStatus',
  workspaceId
];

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
  useListenForAdAccountImportStatus(workspaceId, query.data);
  return query;
}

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

export function useSyncAdAccounts() {
  const workspaceId = useWorkspace()[0]?.id;
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (adAccounts: Array<ConnectAdAccountRequest>): Promise<Array<any>> => {
      return httpClient.post(`/workspace/${workspaceId}/ad-account/sync`, adAccounts);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAdAccountsQueryKey(workspaceId!) });
    }
  });
}

export function useCreateAdAccounts() {
  const workspaceId = useWorkspace()[0]?.id;

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (adAccounts: Array<ConnectAdAccountRequest>): Promise<Array<any>> => {
      return httpClient.post(`/workspace/${workspaceId}/ad-account/add`, { adAccounts });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAdAccountsQueryKey(workspaceId!) });
      queryClient.invalidateQueries({ queryKey: ['getAdAccountsWithImportStatus', workspaceId] });
    }
  });
}

export function useDeleteAdAccounts() {
  const workspaceId = useWorkspace()[0]?.id;

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (adsAccount: ConnectAdAccountRequest): Promise<Array<any>> => {
      return httpClient.post(`/workspace/${workspaceId}/ad-account/remove`, {
        ids: [adsAccount.id]
      });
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
