import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date';
import { Breakdown } from '#/src/types/Breakdown';
import { BreakdownSort } from '#/src/types/BreakdownSort';
import { BreakdownFilter } from '#/src/types/BreakdownFilter';
import { Workspace } from '#/src/types/Workspace';
import { ChartType } from '#/src/types/ChartType';
import { FieldQuery } from '#/src/types/FieldQuery';
import { AdBreakdownModel, AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { BAR_METRICS_LIMIT } from '#/src/components/visualizations/BarChart/utils';
import { LINE_METRICS_LIMIT } from '#/src/components/visualizations/LineChart/uitls';
import { GALLERY_METRICS_LIMIT } from '#/src/components/visualizations/GalleryChart/utils';

export const shouldIncludeThumbnail = (breakdown: Breakdown) =>
  [Breakdown.AD_ID, Breakdown.AD_NAME, Breakdown.VIDEO_ASSET, Breakdown.IMAGE_ASSET].includes(
    breakdown
  );

type DateObj = { year: number; month: number; day: number };

export function createDate(obj: DateObj) {
  return new CalendarDate(obj.year, obj.month, obj.day);
}

export function createPeriod(period: { start: DateObj; end: DateObj }) {
  return { start: createDate(period.start), end: createDate(period.end) };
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
    visualizedItems: initValue.visualizedItems || undefined
  };
}

export function create(
  modelData: AdBreakdownModelValue,
  setValue: (v: AdBreakdownModelValue) => void
): AdBreakdownModel {
  return {
    modelData: modelData,
    setChartType(chartType: ChartType) {
      setValue({ ...modelData, selectedChartType: chartType });
    },

    setAdsAccountId(adsAccountId: string) {
      setValue({ ...modelData, adsAccountId, visualizedItems: undefined });
    },

    setPeriod(period: any) {
      setValue({ ...modelData, period, visualizedItems: undefined });
    },

    setBreakdown(breakdown: Breakdown) {
      setValue({ ...modelData, breakdown, visualizedItems: undefined });
    },

    setFilters(filters: BreakdownFilter[]) {
      setValue({ ...modelData, filters, visualizedItems: undefined });
    },

    setSorting(sort: BreakdownSort[]) {
      setValue({ ...modelData, sort });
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

    setMultipleVizMeasurements(vizMeasurements) {
      setValue({
        ...modelData,
        vizMeasurements: { ...modelData.vizMeasurements, ...vizMeasurements }
      });
    },

    setVizAttributes(viz: string, attributes: string[]) {
      setValue({ ...modelData, vizAttributes: { ...modelData.vizAttributes, [viz]: attributes } });
    },

    setVisualizedItems(items: string[]) {
      setValue({ ...modelData, visualizedItems: items });
    },

    includeThumbnail() {
      return shouldIncludeThumbnail(modelData.breakdown);
    },

    compileForViz(viz: ChartType): {
      adsAccountId: string;
      fields: FieldQuery[];
      filters: BreakdownFilter[];
      dateRange: {
        start: string;
        end: string;
      };
    } {
      const workspaceId = modelData.workspaceId;
      const adsAccountId = modelData.adsAccountId;
      const filters = [
        ...modelData.filters,
        viz !== ChartType.TABLE &&
          modelData.visualizedItems?.reduce(
            (acc, item) => {
              return {
                ...acc,
                conditions: [
                  ...acc.conditions,
                  {
                    fieldName: modelData.breakdown,
                    operator: 'EQUALS',
                    value: item
                  }
                ]
              };
            },
            {
              operator: 'OR',
              conditions: []
            } as BreakdownFilter
          )
      ].filter(Boolean);

      const dateRange = {
        start: modelData.period.start.toString(),
        end: modelData.period.end.toString()
      };

      const sortValue = Array.isArray(modelData.sort) ? modelData.sort : [modelData.sort];
      const sort = sortValue.map((it) => ({
        type: 'SORT',
        name: it.field,
        direction: it.direction
      }));

      const fields: FieldQuery[] = [
        { name: 'countAdId', type: 'ANY_VALUE' },
        { name: modelData.breakdown, type: 'DIMENSION' },
        ...modelData.vizAttributes[viz].map((it) => ({ name: it, type: 'DIMENSION' })),
        ...modelData.vizMeasurements[viz].map((it) => ({ name: it }))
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
  modelData: Partial<AdBreakdownModelValue> | undefined,
  updateFunction?: (model: AdBreakdownModelValue) => void,
  initFunction = init,
  createFunction = create
): AdBreakdownModel {
  const workspace = useWorkspace()[0] as Workspace;
  const initValue = initFunction(modelData, workspace);

  const modelDataRef = useRef(modelData);
  const [model, setModel] = useState<AdBreakdownModelValue>(initValue);

  useEffect(() => {
    if (!modelDataRef.current && modelData) {
      setModel(initFunction(modelData, workspace));
      modelDataRef.current = modelData;
    }
  }, [modelData, workspace]);

  useEffect(() => {
    if (!model || !modelData) {
      return;
    }

    updateFunction?.(model);
  }, [model]);

  return useMemo(() => createFunction(model, setModel), [model]);
}
