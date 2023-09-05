import httpClient from "./backendHttpClient.tsx";
import {useQuery, UseQueryResult} from "@tanstack/react-query";
import {objectHash} from "../utils/objectHash.tsx";
import {AdBreakdownModel, AdBreakdownModelValue, ChartType} from "../types/AdBreakdownModel.tsx";
import {useWorkspace} from "../context/session/hooks/useWorkspace.tsx";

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


export function useGetQueryResult(workflowId: string, model: AdBreakdownModel, selectedChart: ChartType): UseQueryResult<QueryResultItem[]> {
    if (!selectedChart) selectedChart = model.modelData.selectedChartType;
    const workspace = useWorkspace()[0]!
    return useQuery({
        queryKey: getQueryResultKey(model.modelData, selectedChart),
        queryFn: () => httpClient.post(`/data/query-result`, {
            ...model.compileForViz(selectedChart), workflowId, workspaceId: workspace.id
        })
    })
}


export function getFacebookAdCreativeAsset(data: { workspaceId: string, query: any }): Promise<any> {
    return httpClient.post(`/data/facebook/fetch-ad-creative-asset`, data)
}