import httpClient from './backendHttpClient';
import {useQuery, useQueryClient, UseQueryResult} from '@tanstack/react-query';
import {objectHash} from '../utils/objectHash';
import {AdBreakdownModel, AdBreakdownModelValue, ChartType} from '../hooks/AdBreakdownModel';
import pusher from '../context/pusher';
import {useEffect} from 'react';

export function getModelFieldsQueryKey(modelName: string) {
    return ['getModelFields', modelName];
}

export interface ModelFields {
    propertyName: string;
    name: string;
    groupName?: string;
    description?: string;
    fieldType: 'DIMENSION' | 'MEASUREMENT';
    aggregationType?: 'SUM';
    sql: string;
    visible: boolean;
    renderFormat: string;
}

export function useGetModelFields(accountId?: string): UseQueryResult<ModelFields[]> {
    return useQuery({
        queryKey: getModelFieldsQueryKey(accountId || ''),
        queryFn: () => {
            return accountId
                ? httpClient.get(`/data/fields?accountId=${accountId}`)
                : Promise.resolve([]);
        }
    });
}

export interface MeasurementOption {
    label: string;
    value: string;
    group?: string;
    description?: string;
}

export function getMeasurementOptions(
    modelFields?: ModelFields[]
): MeasurementOption[] | undefined {
    const measurementFilter = (it: ModelFields) =>
        ['MEASUREMENT', 'CALCULATED'].includes(it.fieldType) && it.visible;

    return modelFields?.filter(measurementFilter).map((it) => ({
        label: it.name,
        value: it.propertyName,
        group: it.groupName,
        description: it.description
    }));
}

export function getQueryResultKey(modelData: AdBreakdownModelValue, selectedChart: string) {
    return [
        'getQueryResult',
        objectHash({
            ...modelData,
            vizAttributes: modelData.vizAttributes[selectedChart],
            vizMeasurements: modelData.vizMeasurements[selectedChart]
        }),
        selectedChart
    ];
}

interface QueryResultItem {
    [prop: string]: any;
}

export interface AdBreakdownResult {
    workflowId: string;
    percentage: number;
    status: string;
    completed: boolean;
    result: QueryResultItem[];
}

export function useGetQueryResult(
    model: AdBreakdownModel,
    selectedChart: ChartType
): UseQueryResult<AdBreakdownResult> {
    if (!selectedChart) {
        selectedChart = model.modelData.selectedChartType;
    }

    const query = useQuery({
        queryKey: getQueryResultKey(model.modelData, selectedChart),
        queryFn: () =>
            httpClient.post(`/data/stats`, {
                ...model.compileForViz(selectedChart),
                workspaceId: model.modelData.workspaceId
            })
    });

    useQueryResultPusher(query.data?.workflowId, getQueryResultKey(model.modelData, selectedChart));

    return query;
}

export function useQueryResultPusher(workflowId?: string, queryKey?: any[]) {
    const queryClient = useQueryClient();
    return useEffect(() => {
        if (workflowId) {
            const channel = pusher.subscribe(workflowId);
            const unsubscribe = () => {
                channel.unbind('job.status');
                pusher.unsubscribe(workflowId);
            };
            channel.bind('job.status', (data: AdBreakdownResult) => {
                queryClient.setQueryData(queryKey!, () => data);
                if (data.completed) {
                    unsubscribe();
                    queryClient.invalidateQueries({queryKey});
                }
            });

            return unsubscribe;
        }
    }, [workflowId]);
}

export function useFindMetaAssets(props) {
    return useQuery({
        queryKey: ["meta-media", props.adId, props.accountId],
        queryFn: () => httpClient.get(`/data/meta-assets?adId=${props.adId}&accountId=${props.accountId}`)
    });
}

export function useFindPromotedPages(accountId: string) {
    return useQuery({
        queryKey: ["promoted-pages", accountId],
        queryFn: () => httpClient.get(`/data/promoted-facebook-pages?accountId=${accountId}`)
    });
}
