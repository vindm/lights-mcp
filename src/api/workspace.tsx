'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getContentItemsQueryKey } from '#/packages/content-items/queries/useContentItemsQuery';
import { useListenForAdAccountImportStatus } from '#/src/hooks/useListenForAdAccountImportStatus';
import { getAdAccountsQueryKey } from '#/src/queries/useAdAccountsQuery';
import { AdsAccount } from '#/src/types/AdsAccount';
import httpClient from './backendHttpClient';
import { useSessionWorkspaceId } from '../context/session/hooks/useWorkspace';
import { getWorkspaceQueryKey } from '../queries/useWorkspaceQuery';
import { META_ACCOUNT_STATUSES } from '../types/metaAccountStatuses';
import { Workspace } from '../types/Workspace';

export function createWorkspace(data: Partial<Workspace>): Promise<Workspace> {
  return httpClient.post('/workspace', data);
}

interface ReconnectAdAccountRequest {
  workspaceId: string;
  accountId: string;
  accessToken?: string;
}

export interface ConnectAdAccountRequest {
  id: string;
  type: AdsAccount['type'];
  accountId: string;
  name: string;
  currency: string;
  accessToken: string;
  refreshToken?: string;

  amountSpent: number;
  age: number;
  accountStatus: keyof typeof META_ACCOUNT_STATUSES;
}

export const getAdAccountsImportStatusQueryKey = (workspaceId?: string) => [
  'getAdAccountsWithImportStatus',
  workspaceId
];

export function reauthenticateAdAccount(req: ReconnectAdAccountRequest): Promise<Workspace> {
  return httpClient.post<Workspace>(`/workspace/${req.workspaceId}/ad-account/reauthenticate`, req);
}

export function useGetAdAccountsImportStatus() {
  const workspaceId = useSessionWorkspaceId();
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

export function useSyncAdAccounts() {
  const workspaceId = useSessionWorkspaceId();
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
  const workspaceId = useSessionWorkspaceId();

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (adAccounts: Array<ConnectAdAccountRequest>): Promise<Array<any>> => {
      return httpClient.post(`/workspace/${workspaceId}/ad-account/add`, { adAccounts });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAdAccountsQueryKey(workspaceId!) });
      queryClient.invalidateQueries({ queryKey: getContentItemsQueryKey(workspaceId!) });
      queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(workspaceId!) });
      queryClient.invalidateQueries({ queryKey: ['getAdAccountsWithImportStatus', workspaceId] });
    }
  });
}

export function useDeleteAdAccounts() {
  const workspaceId = useSessionWorkspaceId();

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
  const workspaceId = useSessionWorkspaceId();

  return useMutation({
    mutationFn: (adAccount: AdsAccount): Promise<Array<any>> => {
      return httpClient.post(
        `/workspace/${workspaceId}/ad-account/${adAccount.id}/trigger-job`,
        {}
      );
    }
  });
}
