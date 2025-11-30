declare const tolt_referral: string | undefined;

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAnalytics } from '#/packages/analytics';
import { getWorkspacesQueryKey } from '#/packages/workspace/queries/useWorkspacesQuery';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionOrganizationId } from '#/src/libs/session/workspace/useWorkspace';

export function createWorkspace(data: Partial<Workspace>): Promise<Workspace> {
  if (typeof tolt_referral === 'string') {
    data.toltReferral = tolt_referral;
  }
  return httpClient.post('/workspace', data);
}

export const useCreateWorkspaceMutation = (props: {
  onSuccess?: (workspace: Workspace) => void | Promise<void>;
}) => {
  const analytics = useAnalytics();
  const queryClient = useQueryClient();
  const organizationId = useSessionOrganizationId();

  return useMutation({
    mutationFn: (data: Partial<Workspace>) => createWorkspace({ ...data, organizationId }),
    onSuccess: async (workspace: Workspace) => {
      await queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });

      analytics.track('workspace.create', { name: workspace.name });

      if (workspace.adsAccount?.length) {
        workspace.adsAccount.forEach((adAccount) => {
          analytics.track('adAccount.create', {
            type: adAccount.type
          });
        });
      }

      return props.onSuccess?.(workspace);
    }
  });
};
