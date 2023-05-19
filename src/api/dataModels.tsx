import httpClient from "./httpClient.tsx";

export function getModelFields(modelName: string): Promise<any> {
    return httpClient.get(`/data/fields/${modelName}`)
}

export function getModelQuery(data: {viewName: string, fields: any}): Promise<any>{
    return httpClient.post(`/data/query`, data)
}

export function getModelQueryResult(data: {viewName: string, fields: any}): Promise<any>{
    return httpClient.post(`/data/query-result`, data)
}