import httpClient, from "./backendHttpClient.tsx";
import {Workspace} from "../types/Workspace.tsx";
import {useMutation, useQuery} from "@tanstack/react-query";
import {WorkspaceMember} from "../types/WorkspaceMember.tsx";
import {useWorkspace} from "../context/session/hooks/useWorkspace.tsx";
import {useEffect} from "react";

export function createWorkspace(data: any): Promise<any> {
    return httpClient.post("/workspace", data)
}

export function useSetWorkspaceFromLocalStorageEffect() {
    const setWorkspace = useWorkspace()[1]
    return useEffect(() => {
        const id = localStorage.getItem("workspaceId")
        try {
            if (id) {
                httpClient.get<Workspace>("/workspace/" + id).then(setWorkspace)
            }
        } catch (e) {
        }
    }, [])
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
        queryFn: () => httpClient.get<WorkspaceMember[]>(`/workspace/${workspaceId}/members`)
    })
}


interface InviteMemberRequest {
    email: string,
    role: string
}

export function useInviteMember(onSuccess?: () => void) {
    const workspace = useWorkspace()[0]
    return useMutation({
        mutationFn: (req: InviteMemberRequest) => httpClient.post<void>(`/workspace/${workspace?.id}/invite`, req),
        onSuccess: () => {
            if (onSuccess) onSuccess();
        }
    })
}