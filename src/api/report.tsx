import httpClient from "./backendHttpClient.tsx";

export function createReportApi(data: any): Promise<any> {
    return httpClient.post("/report", data).then(report=>({...report, id: report.id.value}))
}

export function getReportsApi(workspaceId: number): Promise<any> {
    return httpClient.get("/report?workspaceId=" + workspaceId).then(reports=>{
        return reports.map(report=>({...report, id: report.id.value}))
    })
}

export function getReportApi(reportId: string): Promise<any> {
    return httpClient.get(`/report/${reportId}`)
        .then(report=>({...report, id: report.id.value}))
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