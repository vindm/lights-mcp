import httpClient from "./backendHttpClient.tsx";

export function createContentItemApi(data: any): Promise<any> {
    return httpClient.post("/content-item", data).then(
        res => ({...res, parentId: data.parentId})
    )
}

export function getContentItemApi(id: string): Promise<any> {
    return httpClient.get(`/content-item/${id}`)
}


export function getContentItemByPublicKeyApi(id: string): Promise<any> {
    return httpClient.get(`/content-item/public-key/${id}`)
}

export function getContentItemsApi(workspaceId: number): Promise<any> {
    return httpClient.get("/content-item?workspaceId=" + workspaceId)
}

export function updateContentItemChildrenApi(contentItemId: string, children: string[]): Promise<any> {
    return httpClient.post(`/content-item/${contentItemId}/children`, {children})
}


export function updateContentItemNameApi(contentItemId: string, req: { name: string, icon: any }): Promise<any> {
    return httpClient.post(`/content-item/${contentItemId}/name`, req)
}

export function updateContentItemDescriptionApi(contentId: string, data: any): Promise<any> {
    return httpClient.post(`/content-item/${contentId}/description`, {description: data})
}


export function updateContentItemDataApi(contentId: string, data: any): Promise<any> {
    return httpClient.post(`/content-item/${contentId}/data`, {data: JSON.stringify(data)})
}

export function publishReport(contentId: string): Promise<any> {
    return httpClient.post(`/content-item/${contentId}/publish`, {})
}


export function unpublishReport(contentId: string): Promise<any> {
    return httpClient.post(`/content-item/${contentId}/unpublish`, {})
}




export function deleteContentItemApi(contentItemId: string): Promise<any> {
    return httpClient.delete(`/content-item/${contentItemId}`)
}
