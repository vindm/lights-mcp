import httpClient from "./backendHttpClient.tsx";

export function createWorkspace(data: any): Promise<any> {
    return httpClient.post("/workspace", data).then(resp=>{
        return {...resp, id: resp.id.value}
    });
}

export function getWorkspaces(): Promise<any> {
    return httpClient.get("/workspace").then(
        resp=>resp.map((w: any)=>({...w, id: w.id.value}))
    );
}

interface ReconnectAdAccountRequest {
    workspaceId: string,
    type: string,
    accessToken: string

}
export function reauthenticateAdAccount(req): Promise<any>{
    return httpClient.post("/workspace/ad-account/reauthenticate", req).then(
        resp=>({...resp, id: resp.id.value})
    );
}