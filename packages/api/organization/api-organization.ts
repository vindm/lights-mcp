import { useMutation, useQuery } from '@tanstack/react-query';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { AdSpendRange } from '#/packages/workspace/types/AdSpendRange';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionOrganizationId } from '#/src/libs/session/workspace/useWorkspace';
import { ApiQueryArgs } from '../api-type-utils';

const organizationQueryKeys = {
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
  const organizationId = useSessionOrganizationId();

  return useQuery<UseReadOrganizationsResponse>({
    queryKey: organizationQueryKeys.list(),
    queryFn: () => httpClient.get<UseReadOrganizationsResponse>('/organizations'),
    enabled: !!organizationId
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
  return useMutation<UseCreateOrganizationResponse, Error, UseCreateOrganizationQueryArgs>({
    mutationFn: ({ payload }) =>
      httpClient.post<UseCreateOrganizationResponse>('/organizations', payload),
    onSuccess: props?.onSuccess,
    onError: props?.onError
  });
};
