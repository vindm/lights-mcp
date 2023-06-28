import httpClient from "./backendHttpClient.tsx";
import {useQuery} from "@tanstack/react-query";
import {objectHash} from "../utils/objectHash.tsx";
import {AdBreakdownModel, AdBreakdownModelValue} from "../models/adBreakdownModel.tsx";

export function getModelFieldsQueryKey(modelName: string){
    return ["getModelFields", modelName];
}
export function useGetModelFields(modelName: string) {
    return useQuery({
        queryKey: getModelFieldsQueryKey(modelName),
        queryFn: () => httpClient.get(`/data/fields/${modelName}`)
    });
}

export function getQueryResultKey(modelData: AdBreakdownModelValue, selectedChart: string){
    return ["getQueryResult", objectHash(modelData),selectedChart]
}
export function useGetQueryResult(model: AdBreakdownModel, selectedChart?: string){
    if(!selectedChart) selectedChart = model.modelData.selectedChartType;
    return useQuery({
        queryKey: getQueryResultKey(model.modelData, selectedChart),
        queryFn: () => httpClient.post(`/data/query-result`,model.compileForViz(selectedChart))
    })
}


export function getFacebookAdCreativeAsset(data: { workspaceId: string, query: any }): Promise<any> {
    return httpClient.post(`/data/facebook/fetch-ad-creative-asset`, data)
}