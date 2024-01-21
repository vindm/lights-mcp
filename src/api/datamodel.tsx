import { useEffect } from 'react';
import { useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';
import { objectHash } from '#/packages/ui';
import pusher from '../context/pusher';
import httpClient from './backendHttpClient';
import { ChartType } from '#/src/types/ChartType';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { AdBreakdownModel, AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';

export function getModelFieldsQueryKey(modelName: string) {
  return ['getModelFields', modelName];
}

export interface ModelFields {
  propertyName: string;
  name: string;
  groupName?: 'Video' | 'Conversion' | 'Traffic' | 'Performance';
  description?: string;
  fieldType: 'DIMENSION' | 'MEASUREMENT';
  aggregationType?: 'SUM';
  sql: string;
  visible: boolean;
  renderFormat: FieldRenderFormat;
}

export function useModelFieldsQuery(accountId?: string): UseQueryResult<ModelFields[]> {
  return useQuery({
    queryKey: getModelFieldsQueryKey(accountId || ''),
    queryFn: () => {
      return accountId
        ? httpClient.get(`/data/fields?accountId=${accountId}`)
        : Promise.resolve([]);
    },
    enabled: Boolean(accountId)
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
      selectedChartType: null,
      vizAttributes: modelData.vizAttributes?.[selectedChart],
      vizMeasurements: modelData.vizMeasurements?.[selectedChart]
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
  selectedChart: ChartType,
  opts?: {
    queryKey?: any;
    select?: (data: AdBreakdownResult) => AdBreakdownResult;
    keepPreviousData?: boolean;
    refetchOnWindowFocus?: boolean;
  }
): UseQueryResult<AdBreakdownResult> {
  if (!selectedChart) {
    selectedChart = model.modelData.selectedChartType;
  }

  const queryKey =
    opts?.queryKey ||
    (model?.modelData ? getQueryResultKey(model.modelData, selectedChart) : undefined);

  const query = useQuery({
    queryKey,
    queryFn: () =>
      httpClient.post(`/data/stats`, {
        ...model.compileForViz(selectedChart),
        workspaceId: model.modelData.workspaceId
      }),
    enabled: Boolean(queryKey),
    select: opts?.select,
    keepPreviousData: opts?.keepPreviousData,
    refetchOnWindowFocus: opts?.refetchOnWindowFocus
  });

  useQueryResultPusher(query.data?.workflowId, queryKey);

  return query;
}

export function useQueryResultPusher(workflowId?: string, queryKey?: any[]) {
  const queryClient = useQueryClient();
  return useEffect(() => {
    if (workflowId && queryKey) {
      const channel = pusher.subscribe(workflowId);
      const unsubscribe = () => {
        channel.unbind('job.status');
        pusher.unsubscribe(workflowId);
      };
      channel.bind('job.status', (data: AdBreakdownResult) => {
        queryClient.setQueryData(queryKey!, () => data);
        if (data.completed) {
          unsubscribe();
          queryClient.invalidateQueries({ queryKey });
        }
      });

      return unsubscribe;
    }
  }, [workflowId, queryKey]);
}

export function useFindMetaAssets(props: { adId?: string; accountId: string }) {
  return useQuery({
    queryKey: ['meta-media', props.adId, props.accountId],
    queryFn: () =>
      httpClient.get(`/data/meta-assets?adId=${props.adId}&accountId=${props.accountId}`),
    enabled: Boolean(props.adId && props.accountId),
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}

export function useFindPromotedPages(accountId?: string) {
  return useQuery({
    queryKey: ['promoted-pages', accountId],
    queryFn: () => httpClient.get(`/data/promoted-facebook-pages?accountId=${accountId}`),
    enabled: Boolean(accountId)
  });
}
