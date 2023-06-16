import httpClient from "./backendHttpClient.tsx";

export function getModelFields(modelName: string): Promise<any> {
    return httpClient.get(`/data/fields/${modelName}`)
}

export function getModelQuery(data: {modelName: string, fields: any}): Promise<any>{
    return httpClient.post(`/data/query`, data)
}

export function getModelQueryResult(data: {modelName: string, fields: any}): Promise<any>{
    return httpClient.post(`/data/query-result`, data)
}

export function getFacebookAdCreativeAsset(data: {workspaceId: string, query: any}): Promise<any>{
    return httpClient.post(`/data/facebook/fetch-ad-creative-asset`, data)
}