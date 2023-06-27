import httpClient from "./backendHttpClient.tsx";

export function createWorkspace(data: any): Promise<any> {
    return httpClient.post("/workspace", data)
}

export function getWorkspaces(): Promise<any> {
    return httpClient.get("/workspace")
}

interface ReconnectAdAccountRequest {
    workspaceId: string,
    type: string,
    accessToken: string

}
export function reauthenticateAdAccount(req: ReconnectAdAccountRequest): Promise<any>{
    return httpClient.post("/workspace/ad-account/reauthenticate", req)
}