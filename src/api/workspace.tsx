import httpClient from "./httpClient.tsx";

export function createWorkspace(data: any): Promise<any> {
    return httpClient.post("/workspace", data);
}

export function getWorkspaces(): Promise<any> {
    return httpClient.get("/workspace");
}