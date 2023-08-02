import httpClient from "./backendHttpClient.tsx";
import {useMutation, useQuery, useQueryClient, UseQueryResult} from "@tanstack/react-query";
import {AxiosError} from "axios";
import {ContentItem} from "../types/ContentItem.tsx";
import {useWorkspace} from "../context/session/hooks/useWorkspace.tsx";

interface ContentItemWithParentId extends ContentItem {
    parentId: string
}

export function createContentItemApi(data: any): Promise<ContentItemWithParentId> {
    return httpClient.post("/content-item", data).then(
        res => ({...res, parentId: data.parentId})
    )
}


export function getContentItemQueryKey(id: string): string[] {
    return ["getContentItem", id]
}

export function useGetContentItem(id: string): UseQueryResult<ContentItem> {
    return useQuery({
        queryKey: getContentItemQueryKey(id),
        queryFn: () => httpClient.get(`/content-item/${id}`)
    })
}

export function useGetContentItems(workspaceId: string): UseQueryResult<ContentItem[]> {
    return useQuery({
        queryKey: ["contentItems", workspaceId],
        queryFn: () => {
            if (workspaceId == null) return Promise.reject("No workspace selected")
            return httpClient.get("/content-item?workspaceId=" + workspaceId)
        }
    });
}

export function useGetContentItemByPublicKey(key: string | undefined): UseQueryResult<ContentItem> {
    return useQuery({
        queryKey: ["contentItemByKey", key],
        queryFn: () => httpClient.get<ContentItem>(`/content-item/public-key/${key}`),
        retry: (failureCount: number, error: AxiosError) => {
            if (error.response?.status === 404) return false
            return failureCount < 3
        }
    });
}

export function updateContentItemChildrenApi(contentItemId: number, children: string[]){
    return httpClient.post<ContentItem>(`/content-item/${contentItemId}/children`, {children})
}


export function updateContentItemNameApi(contentItemId: string, req: { name: string, icon: any }): Promise<any> {
    // TODO: remove this
    return httpClient.post<ContentItem>(`/content-item/${contentItemId}/name`, req)
}

export function useUpdateContentItemNameMutation(id: string | undefined) {
    const queryClient = useQueryClient();
    const workspaceId = useWorkspace()[0]?.id
    return useMutation({
        mutationFn: (data: { name: string }): Promise<ContentItem> => {
            if (id == null) return Promise.reject("No report uuid");
            return httpClient.post(`/content-item/${id}/name`, data)
        },
        onMutate: (data: { name: string }) => {
            queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), (input) => {
                if (input) {
                    return {...input, ...data}
                }
            })
        },
        onSuccess: (data: ContentItem) => {
            queryClient.setQueryData<ContentItem[]>(["contentItems", workspaceId], (input)=>{
                if(input){
                    return input.map(it=>(it.id === data.id)? data : it)
                }
            })
        }
    })
}

export function useUpdateContentItemNameAndIconMutation(id: string | undefined) {
    const queryClient = useQueryClient();
    const workspaceId = useWorkspace()[0]?.id
    return useMutation({
        mutationFn: (data: { name: string , icon: string}): Promise<ContentItem> => {
            if (id == null) return Promise.reject("No report uuid");
            return httpClient.post(`/content-item/${id}/name_icon`, data)
        },
        onMutate: (data: { name: string }) => {
            queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), (input) => {
                if (input) {
                    return {...input, ...data}
                }
            })
        },
        onSuccess: (data: ContentItem) => {
            queryClient.setQueryData<ContentItem[]>(["contentItems", workspaceId], (input)=>{
                if(input){
                    return input.map(it=>(it.id === data.id)? data : it)
                }
            })
        }
    })
}

export function useUpdateContentItemIconMutation(id: string | undefined) {
    const queryClient = useQueryClient();
    const workspaceId = useWorkspace()[0]?.id
    return useMutation({
        mutationFn: (data: { icon: string }): Promise<ContentItem> => {
            if (id == null) return Promise.reject("No report uuid");
            return httpClient.post(`/content-item/${id}/icon`, data)
        },
        onMutate: (data: { icon: string }) => {
            queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), (input) => {
                if (input) {
                    return {...input, ...data}
                }
            })
        },
        onSuccess: (data: ContentItem) => {
            queryClient.setQueryData<ContentItem[]>(["contentItems", workspaceId], (input)=>{
                if(input){
                    return input.map(it=>(it.id === data.id)? data : it)
                }
            })
        }
    })
}


export function useUpdateContentItemDescriptionMutation(id: string | undefined) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (description: string) => {
            if (id == null) return Promise.reject("No report uuid");
            return httpClient.post<ContentItem>(`/content-item/${id}/description`, {description: description})
        },
        onMutate: (description) => {
            queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), (old) => {
                if(old) {
                    return {...old, description}
                }
            })
        }
    })
}

export function useUpdateContentItemDataMutation(id: string | undefined) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: any) => {
            if (id == null) return Promise.reject("No report uuid");
            return httpClient.post(`/content-item/${id}/data`, {data: JSON.stringify(data)})
        },
        onMutate: (data) => {
            queryClient.setQueryData<ContentItem>(getContentItemQueryKey(id!), (old) => {
                if(old) {
                    return {...old, data}
                }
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
            queryClient.setQueryData(getContentItemQueryKey(id!), () => {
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
            queryClient.setQueryData(getContentItemQueryKey(id!), () => {
                return v
            })
        }
    })
}


export function deleteContentItemApi(contentItemId: string): Promise<any> {
    return httpClient.del(`/content-item/${contentItemId}`)
}
