import httpClient from "./backendHttpClient.tsx";
import {Workspace} from "../types/Workspace.tsx";
import {useQuery} from "@tanstack/react-query";

export function createWorkspace(data: any): Promise<any> {
    return httpClient.post("/workspace", data)
}

export function getWorkspaces(): Promise<any> {
    return httpClient.get<Workspace[]>("/workspace")
}

export function useGetWorkspaces() {
    return useQuery({
        queryKey: ["getWorkspaces"],
        queryFn:  ()=>httpClient.get<Workspace[]>("/workspace")
    })
}

interface ReconnectAdAccountRequest {
    workspaceId: string,
    type: string,
    accessToken: string

}
export function reauthenticateAdAccount(req: ReconnectAdAccountRequest): Promise<any>{
    return httpClient.post("/workspace/ad-account/reauthenticate", req)
}