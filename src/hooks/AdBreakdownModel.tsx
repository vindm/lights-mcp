import { useEffect, useMemo, useRef, useState } from 'react';
import { getLocalTimeZone, parseDate, today } from '@internationalized/date';
import { Breakdown } from '#/src/types/Breakdown';
import { BreakdownFilter } from '#/src/types/BreakdownFilter';
import { Workspace } from '#/src/types/Workspace';
import { ChartType } from '#/src/types/ChartType';
import { FieldQuery } from '#/src/types/FieldQuery';
import {
  AdBreakdownModel,
  AdBreakdownModelValue,
  AdBreakdownStats,
  AdBreakdownStatsColumn,
  AdBreakdownStatsFilter,
  AdBreakdownStatsPeriod,
  AdBreakdownStatsSort,
  AdBreakdownStatsVisualization
} from '#/src/types/AdBreakdownModel';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { BAR_METRICS_LIMIT } from '#/src/components/visualizations/BarChart/utils';
import { LINE_METRICS_LIMIT } from '#/src/components/visualizations/LineChart/uitls';
import { GALLERY_METRICS_LIMIT } from '#/src/components/visualizations/GalleryChart/utils';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';

export const shouldIncludeThumbnail = (breakdown: Breakdown) =>
  [Breakdown.AD_ID, Breakdown.AD_NAME, Breakdown.VIDEO_ASSET, Breakdown.IMAGE_ASSET].includes(
    breakdown
  );

export function createPeriod(period: { start: string; end: string }) {
  return { start: parseDate(period.start), end: parseDate(period.end) };
}

export function createInterval(days: number) {
  const t = today(getLocalTimeZone());
  return { start: t.subtract({ days }), end: t };
}

export function init(
  value?: Partial<AdBreakdownModelValue>,
  workspace?: Workspace
): AdBreakdownModelValue {
  const initValue = value || {};

  const barVizMeasurements = initValue.vizMeasurements?.BAR?.slice(0, BAR_METRICS_LIMIT);
  const lineVizMeasurements = initValue.vizMeasurements?.LINE?.slice(0, LINE_METRICS_LIMIT);
  const galleryVizMeasurements = initValue.vizMeasurements?.GALLERY?.slice(
    0,
    GALLERY_METRICS_LIMIT
  );
  const tableVizMeasurements = initValue.vizMeasurements?.TABLE;

  return {
    workspaceId: initValue.workspaceId || workspace?.id || '',
    adsAccountId:
      initValue.adsAccountId ||
      (workspace && workspace.adsAccount.length > 0 ? workspace?.adsAccount[0].id : undefined),
    period: initValue.period?.start ? createPeriod(initValue.period) : createInterval(14),
    breakdown: initValue.breakdown || Breakdown.AD_NAME,
    measurements: [
      { label: 'Spend', value: 'spend', type: 'sum' },
      { label: 'Clicks', value: 'clicks', type: 'sum' }
    ],
    filters: initValue.filters || [],
    sort: initValue.sort || [{ field: 'spend', direction: 'DESC' }],
    selectedChartType: initValue.selectedChartType || (value ? ChartType.BAR : null),
    vizMeasurements: {
      BAR: barVizMeasurements?.length ? barVizMeasurements : ['spend', 'clicks'],
      LINE: lineVizMeasurements?.length ? lineVizMeasurements : ['spend'],
      GALLERY: galleryVizMeasurements?.length
        ? galleryVizMeasurements
        : ['spend', 'clicks', 'reach'],
      TABLE: tableVizMeasurements?.length ? tableVizMeasurements : ['spend', 'clicks', 'reach']
    },
    vizAttributes: {
      BAR: initValue.vizAttributes?.BAR || [],
      LINE: initValue.vizAttributes?.LINE || [],
      TABLE: initValue.vizAttributes?.TABLE || [],
      GALLERY: initValue.vizAttributes?.GALLERY || []
    },
    visualizedItems: initValue.visualizedItems || undefined,

    config: initValue.config || {},
    columns: initValue.columns || [],
    visualizations: initValue.visualizations || {}
  };
}

export function create(
  modelData: AdBreakdownModelValue,
  setValue: (v: AdBreakdownModelValue) => void
): AdBreakdownModel {
  return {
    modelData: modelData,
    setChartType(chartType: ChartType) {
      setValue({ ...modelData, config: { ...modelData.config, selectedVisualization: chartType } });
    },

    setAdsAccountId(adsAccountId: string) {
      setValue({
        ...modelData,
        config: { ...modelData.config, adsAccountId, selectedRows: undefined }
      });
    },

    setPeriod(period: AdBreakdownStatsPeriod) {
      setValue({
        ...modelData,
        config: { ...modelData.config, period, selectedRows: undefined }
      });
    },

    setBreakdown(breakdown: Breakdown) {
      setValue({
        ...modelData,
        config: { ...modelData.config, breakdown, selectedRows: undefined }
      });
    },

    setFilters(filters: AdBreakdownStatsFilter[]) {
      setValue({
        ...modelData,
        config: { ...modelData.config, filters, selectedRows: undefined }
      });
    },

    setSorting(sort: AdBreakdownStatsSort[]) {
      setValue({ ...modelData, config: { ...modelData.config, sort } });
    },

    setSelectedRows(items: string[]) {
      setValue({ ...modelData, config: { ...modelData.config, selectedRows: items } });
    },

    setColumns(columns: AdBreakdownStatsColumn[]) {
      setValue({ ...modelData, columns });
    },

    setVisualizations(viz: ChartType, visualizations: AdBreakdownStatsVisualization) {
      setValue({
        ...modelData,
        visualizations: { ...modelData.visualizations, [viz]: visualizations }
      });
    },

    includeThumbnail() {
      return shouldIncludeThumbnail(modelData.config.breakdown);
    },

    setMeasurements(measurements: any[]) {
      setValue({ ...modelData, measurements });
    },

    setVizMeasurements(viz: string, attributes: string[]) {
      setValue({
        ...modelData,
        vizMeasurements: { ...modelData.vizMeasurements, [viz]: attributes }
      });
    },

    setVizAttributes(viz: string, attributes: string[]) {
      setValue({ ...modelData, vizAttributes: { ...modelData.vizAttributes, [viz]: attributes } });
    },

    compileForViz(viz: ChartType): {
      adsAccountId: string;
      fields: FieldQuery[];
      filters: AdBreakdownModelValue['config']['filters'];
      dateRange: {
        start: string;
        end: string;
      };
    } {
      const workspaceId = modelData.config.workspaceId;
      const adsAccountId = modelData.config.adsAccountId;
      const filters = [
        ...(modelData.config.filters || [])
        // viz !== ChartType.TABLE &&
        //   modelData.config.selectedRows && {
        //     operator: 'AND',
        //     conditions: [
        //       {
        //         propertyName: modelData.breakdown,
        //         operator: 'IN',
        //         value: modelData.config.selectedRows.join(',')
        //       }
        //     ]
        //   }
      ].filter(Boolean);

      const dateRange = {
        start: modelData.period.start.toString(),
        end: modelData.period.end.toString()
      };

      const sortValue = Array.isArray(modelData.config.sort)
        ? modelData.config.sort
        : [modelData.config.sort];
      const sort = sortValue.filter(Boolean).map((it) => ({
        type: 'SORT',
        propertyName: it.propertyName,
        direction: it.direction
      }));

      const fields: FieldQuery[] = [
        { name: 'countAdId', type: 'ANY_VALUE' },
        { name: modelData.config.breakdown, type: 'DIMENSION' },

        ...(
          (viz === ChartType.TABLE ? modelData.columns : modelData.visualizations[viz].columns) ||
          []
        )
          .filter((it) => it.propertyName !== modelData.config.breakdown)
          .map((it) => ({
            name: it.propertyName
            // type: NOT_MEASURABLE_MODEL_FIELDS.includes(it.propertyName) ? 'ANY_VALUE' : 'DIMENSION'
          }))
      ].filter(Boolean);

      if (viz == ChartType.LINE) {
        fields.push({ name: 'dateStart', type: 'DIMENSION' });
      }

      if (this.includeThumbnail()) {
        fields.push({ name: 'thumbnailUrl', type: 'ANY_VALUE' });
      }

      if (this.includeThumbnail() && viz === ChartType.GALLERY) {
        fields.push(
          { name: 'largeThumbnailUrl', type: 'ANY_VALUE' },
          { name: 'assetType', type: 'DIMENSION' }
        );
      }

      return {
        workspaceId,
        adsAccountId,
        sort,
        fields,
        filters,
        dateRange
      };
    }
  };
}

export function useAdBreakdownModel(
  id: string,
  updatedAt: number,
  modelData: Partial<AdBreakdownModelValue> | undefined,
  updateFunction?: (model: AdBreakdownStats) => void,
  initFunction = init,
  createFunction = create
): AdBreakdownModel {
  const workspace = useWorkspace()[0] as Workspace;
  const initValue = initFunction(modelData, workspace);

  const modelDataRef = useRef(modelData);
  const [modelValue, setModelValue] = useState<AdBreakdownModelValue>(initValue);

  const model = useMemo(() => createFunction(modelValue, setModelValue), [modelValue]);

  useEffect(() => {
    if (!modelDataRef.current && modelData) {
      setModelValue(initFunction(modelData, workspace));
      modelDataRef.current = modelData;
    }
  }, [modelData, workspace]);

  useEffect(() => {
    if (!modelValue || !modelData) {
      return;
    }

    updateFunction?.({
      config: modelValue.config,
      columns: modelValue.columns,
      visualizations: modelValue.visualizations
    });
  }, [modelValue]);

  return useMemo(() => ({ ...model, id, updatedAt }), [model, id, updatedAt]);
}
