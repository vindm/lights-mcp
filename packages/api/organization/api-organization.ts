import { useQuery } from '@tanstack/react-query';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { AdSpendRange } from '#/packages/workspace/types/AdSpendRange';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionOrganizationId } from '#/src/libs/session/workspace/useWorkspace';

const organizationQueryKeys = {
  detail: (organizationId: string) => ['organization', organizationId] as const,
  list: () => ['organizations'] as const
};

export interface UseReadOrganizationResponse {
  id: string;
  name: string;
  organizationType: 'ORGANIZATION' | 'AGENCY';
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
