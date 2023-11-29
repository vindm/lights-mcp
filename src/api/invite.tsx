import {useWorkspace} from "#/src/context/session/hooks/useWorkspace";
import httpClient from "#/src/api/backendHttpClient";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {WorkspaceInvite} from "#/src/types/workspaceInvite";
import {Workspace} from "#/src/types/Workspace";
import {defaultAxiosRetry} from "#/src/utils/defaultAxiosRetry";

export interface InviteMemberRequest {
    email: string,
    role: string
}

export function useInviteMember(onSuccess?: (m: WorkspaceInvite) => void) {
    const workspace = useWorkspace()[0]
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (req: InviteMemberRequest) => httpClient.post<WorkspaceInvite>(
            `/invite`, {...req, workspaceId: workspace?.id}
        ),
        onSuccess: (m) => {
            if (onSuccess) onSuccess(m);
            queryClient.invalidateQueries({queryKey: ["getMembers", workspace!.id]})

        }
    })
}

export function useGetInvite(uuid: string) {
    return useQuery({
        queryFn: () => httpClient.get<WorkspaceInvite>(
            `/invite/${uuid}`,
        ),
        queryKey: ["invite", uuid],
        retry: defaultAxiosRetry
    })
}


export enum AcceptInviteResponseStatus {
  ACCEPTED = "ACCEPTED",
  ALREADY_ACCEPTED = "ALREADY_ACCEPTED",
  INVITE_NOT_FOUND = "INVITE_NOT_FOUND",
  ACCEPTED_BY_ANOTHER_USER = "ACCEPTED_BY_ANOTHER_USER"
}

export interface AcceptInviteResponse {
  status: AcceptInviteResponseStatus,
  workspace: Workspace
}

export function useAcceptInvite() {
    const setWorkspace = useWorkspace()[1]

    return useMutation({
      mutationFn: (uuid: string) => httpClient.post<AcceptInviteResponse>(
            `/invite/${uuid}/accept`, {}
        ),
      onSuccess: (r) => {
            // TODO: Log into this account
        setWorkspace(r.workspace)
        return r
        }
    })
}
