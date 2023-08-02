import httpClient from "./backendHttpClient.tsx";
import {useQuery, UseQueryResult} from "@tanstack/react-query";
import {objectHash} from "../utils/objectHash.tsx";
import {AdBreakdownModel, AdBreakdownModelValue, ChartType} from "../types/AdBreakdownModel.tsx";

export function getModelFieldsQueryKey(modelName: string){
    return ["getModelFields", modelName];
}

/*
{
  "propertyName": "adId",
  "name": "Ad id",
  "fieldType": "DIMENSION",
  "dataType": "String",
  "aggregationType": "null",
  "sql": "Ad id.AD_ID",
  "visible": false,
  "renderFormat": "STRING"
}
 */

interface ModelFields{
    propertyName: string,
    name: string,
    fieldType: "DIMENSION"|"MEASUREMENT",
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

export function getQueryResultKey(modelData: AdBreakdownModelValue, selectedChart: string){
    return ["getQueryResult", objectHash(modelData),selectedChart]
}

interface QueryResultItem{
    [prop: string]: any
}



export function useGetQueryResult(model: AdBreakdownModel, selectedChart: ChartType): UseQueryResult<QueryResultItem[]>{
    if(!selectedChart) selectedChart = model.modelData.selectedChartType;
    return useQuery({
        queryKey: getQueryResultKey(model.modelData, selectedChart),
        queryFn: () => httpClient.post(`/data/query-result`,model.compileForViz(selectedChart))
    })
}


export function getFacebookAdCreativeAsset(data: { workspaceId: string, query: any }): Promise<any> {
    return httpClient.post(`/data/facebook/fetch-ad-creative-asset`, data)
}