import { useMutation } from '@tanstack/react-query';
import { fbLogin } from '#/packages/ads-account/utils/loginToFacebook';
import { getAdAccountsQueryUrl } from '#/packages/workspace/queries/useWorkspaceQuery';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

interface ReconnectAdAccountRequest {
  workspaceId: string;
  accountId: string;
  accessToken?: string;
}

export function reauthenticateAdAccount(req: ReconnectAdAccountRequest): Promise<Workspace> {
  return req.workspaceId
    ? httpClient.post<Workspace>(`${getAdAccountsQueryUrl(req.workspaceId)}/reauthenticate`, req)
    : null;
}

export const useAdsAccountReAuthMutation = () => {
  const [workspace, setWorkspace] = useWorkspace();
  const workspaceId = workspace?.id;

  return useMutation({
    mutationFn: async (accountId: string) => {
      if (!workspaceId) {
        throw new Error('workspaceId is required');
      }

      const response: any = await fbLogin();

      return await reauthenticateAdAccount({
        workspaceId,
        accountId,
        accessToken: response.authResponse.accessToken
      });
    },
    onSuccess: (workspace: Workspace) => {
      setWorkspace(workspace);
    }
  });
};
