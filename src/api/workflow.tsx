import httpClient from "./backendHttpClient.tsx";

export function getWorkflowStatusApi(id: string): Promise<any> {
    return httpClient.get(`/workflow/status/${id}`)
}

export function startWorkflowApi(props: any): Promise<any> {
    return httpClient.post(`/workflow/start`, props)
}

