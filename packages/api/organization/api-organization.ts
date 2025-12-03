/* eslint-disable @typescript-eslint/no-non-null-assertion */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { getWorkspacesQueryKey } from '#/packages/workspace/queries/useWorkspacesQuery';
import { AdSpendRange } from '#/packages/workspace/types/AdSpendRange';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionOrganizationId } from '#/src/libs/session/workspace/useWorkspace';
import { ApiQueryArgs } from '../lib/api-type-utils';

export const organizationQueryKeys = {
  detail: (organizationId: string) => ['organization', organizationId] as const,
  list: () => ['organizations'] as const
};

export enum OrganizationType {
  ORGANIZATION = 'ORGANIZATION',
  AGENCY = 'AGENCY'
}

export interface UseReadOrganizationResponse {
  id: string;
  name: string;
  organizationType: OrganizationType;
  billingEmail?: string;
  logo?: string;
  timezone?: string;
  website?: string;
  adSpendRange?: keyof typeof AdSpendRange;
  createdAt: number;
  updatedAt: number;
  subscriptionType: SubscriptionType;
  firstWorkspace?: Workspace;
}

export const useReadOrganization = () => {
  const organizationId = useSessionOrganizationId();

  return useQuery({
    queryKey: organizationQueryKeys.detail(organizationId!),
    queryFn: () => httpClient.get<UseReadOrganizationResponse>(`/organizations/${organizationId}`),
    enabled: !!organizationId
  });
};

export type UseReadOrganizationsResponse = UseReadOrganizationResponse[];

export const useReadOrganizations = () => {
  return useQuery<UseReadOrganizationsResponse>({
    queryKey: organizationQueryKeys.list(),
    queryFn: () => httpClient.get<UseReadOrganizationsResponse>('/organizations')
  });
};

export type UseCreateOrganizationQueryArgs = ApiQueryArgs<{
  payload: {
    organization: {
      name: string;
      type: OrganizationType;
      website?: string;
      adSpendRange?: keyof typeof AdSpendRange;
    };
    workspace: {
      name: string;
    };
  };
}>;

export type UseCreateOrganizationResponse = UseReadOrganizationResponse;

export const useCreateOrganization = (props?: {
  onSuccess?: (organization: UseCreateOrganizationResponse) => void | Promise<void>;
  onError?: (error: Error) => void;
}) => {
  const queryClient = useQueryClient();

  return useMutation<UseCreateOrganizationResponse, Error, UseCreateOrganizationQueryArgs>({
    mutationFn: ({ payload }) =>
      httpClient.post<UseCreateOrganizationResponse>('/organizations', payload),
    onSuccess: async (organization) => {
      await queryClient.invalidateQueries({ queryKey: organizationQueryKeys.list() });
      await queryClient.invalidateQueries({
        queryKey: organizationQueryKeys.detail(organization.id)
      });
      await queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      return props?.onSuccess?.(organization);
    },
    onError: props?.onError
  });
};

export type UseUpdateOrganizationQueryArgs = ApiQueryArgs<{
  payload: {
    name?: string;
    website?: string;
    adSpendRange?: keyof typeof AdSpendRange;
  };
}>;

export type UseUpdateOrganizationResponse = UseReadOrganizationResponse;

export const useUpdateOrganization = (props?: { onSuccess?: () => void | Promise<void> }) => {
  const organizationId = useSessionOrganizationId();
  const queryClient = useQueryClient();

  return useMutation<UseUpdateOrganizationResponse, Error, UseUpdateOrganizationQueryArgs>({
    mutationFn: ({ payload }) =>
      httpClient.patch<UseUpdateOrganizationResponse>(`/organizations/${organizationId}`, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: organizationQueryKeys.list() });
      await queryClient.invalidateQueries({
        queryKey: organizationQueryKeys.detail(organizationId!)
      });
      await queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      return props?.onSuccess?.();
    }
  });
};

export const useDeleteOrganization = () => {
  const organizationId = useSessionOrganizationId();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => httpClient.del<void>(`/organizations/${organizationId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: organizationQueryKeys.list()
      });
      queryClient.invalidateQueries({
        queryKey: organizationQueryKeys.detail(organizationId!)
      });
      queryClient.invalidateQueries({
        queryKey: getWorkspacesQueryKey()
      });
    }
  });
};

export const useOrganizationLogoMutation = (organizationId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file: File) => {
      if (!organizationId) throw new Error('Organization ID is required');

      const formData = new FormData();
      formData.append('file', file);

      return httpClient.post<UseReadOrganizationResponse>(
        `/organizations/${organizationId}/logo`,
        formData
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: organizationQueryKeys.detail(organizationId) });
      queryClient.invalidateQueries({ queryKey: organizationQueryKeys.list() });
      queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
    }
  });
};
