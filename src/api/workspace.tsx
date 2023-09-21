import httpClient from "./backendHttpClient";
import {Workspace} from "../types/Workspace";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {WorkspaceMember} from "../types/WorkspaceMember";
import {useWorkspace} from "../context/session/hooks/useWorkspace";

export function createWorkspace(data: any): Promise<any> {
    return httpClient.post("/workspace", data)
}

export function getWorkspaceFromLocalStorage() {
    const id = localStorage.getItem("workspaceId")
    try {
        if (id) {
            return httpClient.get<Workspace>("/workspace/" + id)
        } else {
            return Promise.resolve()
        }
    } catch (e) {
        return Promise.resolve()
    }
}

export function useGetWorkspaces() {
    return useQuery({
        queryKey: ["getWorkspaces"],
        queryFn: () => httpClient.get<Workspace[]>("/workspace")
    })
}

interface ReconnectAdAccountRequest {
    workspaceId: string,
    type: string,
    accessToken: string

}

export function reauthenticateAdAccount(req: ReconnectAdAccountRequest): Promise<Workspace> {
    return httpClient.post<Workspace>("/workspace/ad-account/reauthenticate", req)
}

export function useGetMembers() {
    const workspaceId = useWorkspace()[0]?.id
    return useQuery({
        queryKey: ["getMembers", workspaceId],
        queryFn: () => httpClient.get<WorkspaceMember[]>(`/workspace/${workspaceId}/member`)
    })
}


interface InviteMemberRequest {
    email: string,
    role: string
}

export function useInviteMember(onSuccess?: () => void) {
    const workspace = useWorkspace()[0]
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (req: InviteMemberRequest) => httpClient.post<void>(`/workspace/${workspace?.id}/invite`, req),
        onSuccess: () => {
            if (onSuccess) onSuccess();
            queryClient.invalidateQueries({queryKey: ["getMembers", workspace!.id]})

        }
    })
}