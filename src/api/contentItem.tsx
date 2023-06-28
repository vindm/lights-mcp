import httpClient from "./backendHttpClient.tsx";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {AxiosError} from "axios";

export function createContentItemApi(data: any): Promise<any> {
    return httpClient.post("/content-item", data).then(
        res => ({...res, parentId: data.parentId})
    )
}


export function getContentItemQueryKey(id: string) {
    return ["getContentItem", id]
}
export function useGetContentItem(id: string) {
    return useQuery({
        queryKey: getContentItemQueryKey(id),
        queryFn: () => httpClient.get(`/content-item/${id}`)
    })
}

export function useGetContentItems(workspaceId: number) {
    return useQuery({
        queryKey: ["contentItems", workspaceId],
        queryFn: () => {
            if (workspaceId == null) return Promise.reject("No workspace selected")
            return httpClient.get("/content-item?workspaceId=" + workspaceId)
        }
    });
}

export function useGetContentItemByPublicKey(key: string|undefined) {
    return useQuery({
        queryKey: ["contentItemByKey", key],
        queryFn: () => httpClient.get(`/content-item/public-key/${key}`),
        retry: (failureCount: number, error: AxiosError) => {
            if (error.response?.status === 404) return false
            return failureCount < 3
        }
    });
}

export function updateContentItemChildrenApi(contentItemId: string, children: string[]): Promise<any> {
    return httpClient.post(`/content-item/${contentItemId}/children`, {children})
}


export function updateContentItemNameApi(contentItemId: string, req: { name: string, icon: any }): Promise<any> {
    // TODO: remove this
    return httpClient.post(`/content-item/${contentItemId}/name`, req)
}

export function useUpdateContentItemNameMutation(id: string | undefined) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: { name: string }) => {
            if (id == null) return Promise.reject("No report uuid");
            return httpClient.post(`/content-item/${id}/name`, data)
        },
        onMutate: (data) => {
            queryClient.setQueryData(getContentItemQueryKey(id!), (old) => {
                return {...old, ...data}
            })
        },
        onSuccess: (data) => {
            //queryClient.invalidateQueries({queryKey: ['report', params.uuid]})
            //queryClient.invalidateQueries({queryKey: ['reports', workspace?.id]})
            // TODO: invalidate sidebar query
        }
    })
}

export function useUpdateContentItemDescriptionMutation(id: string | undefined) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (description: string) => {
            if (id == null) return Promise.reject("No report uuid");
            return httpClient.post(`/content-item/${id}/description`, {description: description})
        },
        onMutate: (description) => {
            queryClient.setQueryData(getContentItemQueryKey(id!), (old) => {
                return {...old, description}
            })
        }
    })
}

export function useUpdateContentItemDataMutation(id: string|undefined){
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => {
            if (id == null) return Promise.reject("No report uuid");
            return httpClient.post(`/content-item/${id}/data`, {data: JSON.stringify(data)})
        },
        onMutate: (data) => {
            queryClient.setQueryData(getContentItemQueryKey(id), (old) => {
                return {...old, data}
            })
        }
    })
}

export function usePublishReportMutation(id: string | undefined) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => {
            return httpClient.post(`/content-item/${id}/publish`, {})
        },
        onSuccess: (v) => {
            queryClient.setQueryData(getContentItemQueryKey(id!), (old: any) => {
                return v
            })
        }
    })
}

export function useUnpublishReportMutation(id: string | undefined) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => {
            return httpClient.post(`/content-item/${id}/unpublish`, {})
        },
        onSuccess: (v) => {
            queryClient.setQueryData(getContentItemQueryKey(id!), (old: any) => {
                return v
            })
        }
    })
}



export function deleteContentItemApi(contentItemId: string): Promise<any> {
    return httpClient.delete(`/content-item/${contentItemId}`)
}
