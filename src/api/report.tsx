import httpClient from "./backendHttpClient.tsx";

export function createReportApi(data: any): Promise<any> {
    return httpClient.post("/report", data).then(
        res => ({...res, parentId: data.parentId})
    )
}

export function getReportsApi(workspaceId: number): Promise<any> {
    return httpClient.get("/report?workspaceId=" + workspaceId)
}

export function getReportApi(reportId: string): Promise<any> {
    return httpClient.get(`/report/${reportId}`)
}

export function updateReportInfoApi(reportId: string, data: any): Promise<any> {
    return httpClient.post(`/report/${reportId}/info`, data)
}

export function updateReportDataApi(reportId: string, data: any): Promise<any> {
    return httpClient.post(`/report/${reportId}/data`, {data: JSON.stringify(data)})
}

export function updatePositionApi(reportId: string, data: {position: number}): Promise<any> {
    return httpClient.post(`/report/${reportId}/position`, data)
}