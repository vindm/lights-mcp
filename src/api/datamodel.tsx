import httpClient  from "./backendHttpClient.tsx";
import {useQuery, useQueryClient, UseQueryResult} from "@tanstack/react-query";
import {objectHash} from "../utils/objectHash.tsx";
import {AdBreakdownModel, AdBreakdownModelValue, ChartType} from "../types/AdBreakdownModel.tsx";
import pusher from "../services/pusher.tsx";
import {useEffect} from "react";

export function getModelFieldsQueryKey(modelName: string) {
    return ["getModelFields", modelName];
}
interface ModelFields {
    propertyName: string,
    name: string,
    fieldType: "DIMENSION" | "MEASUREMENT",
    aggregationType?: "SUM",
    sql: string,
    visible: boolean,
    renderFormat: string
}

export function useGetModelFields(modelName: string): UseQueryResult<ModelFields[]> {
    return useQuery({
        queryKey: getModelFieldsQueryKey(modelName),
        queryFn: () => httpClient.get(`/data/fields/${modelName}`)
    });
}

interface MeasurementOption {
    label: string,
    value: string
}

export function getMeasurementOptions(modelFields?: ModelFields[]): MeasurementOption[]|undefined {
    const measurementFilter = (it: ModelFields) => ["MEASUREMENT", "CALCULATED"].includes(it.fieldType) && it.visible
    return modelFields?.filter(measurementFilter)
        .map(it => ({
            label: it.name, value: it.propertyName
        }))
}

export function getQueryResultKey(modelData: AdBreakdownModelValue, selectedChart: string) {
    return ["getQueryResult", objectHash(modelData), selectedChart]
}

interface QueryResultItem {
    [prop: string]: any
}

export interface AdBreakdownResult {
    workflowId: string,
    percentage: number,
    status: string,
    completed: boolean,
    adsMetaCompleted: boolean,
    adsMetaPercentage: number,
    result: QueryResultItem[]
}


export function useGetQueryResult(model: AdBreakdownModel, selectedChart: ChartType): UseQueryResult<AdBreakdownResult> {
    if (!selectedChart) selectedChart = model.modelData.selectedChartType;
    return useQuery({
        queryKey: getQueryResultKey(model.modelData, selectedChart),
        queryFn: () => httpClient.post(`/data/stats`, {
            ...model.compileForViz(selectedChart), workspaceId: model.modelData.workspaceId
        }),
    })
}

export function useQueryResultPusher(workflowId?: string, queryKey?: any[]){
    const queryClient = useQueryClient();
    return useEffect(()=>{
        if(workflowId){
            const channel = pusher.subscribe(workflowId)
            const unsubscribe = ()=>{
                channel.unbind("status.update");
                pusher.unsubscribe(workflowId)
            }
            channel.bind("status.update", (data:AdBreakdownResult)=>{
                queryClient.setQueryData(queryKey!, ()=>data)
                if(data.adsMetaCompleted){
                    unsubscribe()
                    queryClient.invalidateQueries({queryKey})
                }
            })

            return unsubscribe
        }
    }, [workflowId])
}



export function getFacebookAdCreativeAsset(data: { workspaceId: string, query: any }): Promise<any> {
    return httpClient.post(`/data/facebook/fetch-ad-creative-asset`, data)
}