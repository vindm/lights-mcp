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
    }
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
      setValue({ ...modelData, adsAccountId });
    },

    setPeriod(period: any) {
      setValue({ ...modelData, period });
    },

    setBreakdown(breakdown: Breakdown) {
      setValue({ ...modelData, breakdown });
    },

    setSorting(sort: BreakdownSort[]) {
      setValue({ ...modelData, sort });
    },

    setFilters(filters: BreakdownFilter[]) {
      setValue({ ...modelData, filters });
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

    includeThumbnail() {
      return shouldIncludeThumbnail(modelData.breakdown);
    },

    compileForViz(viz: ChartType): {
      adsAccountId: string;
      fields: FieldQuery[];
      filters: any[];
      dateRange: any;
    } {
      //const period = getDatePeriodsValue(modelData.period)
      if (!Array.isArray(modelData.sort)) {
        modelData.sort = [modelData.sort];
      }

      return {
        adsAccountId: this.modelData.adsAccountId,
        fields: [
          this.includeThumbnail() && { name: 'thumbnailUrl', type: 'ANY_VALUE' },
          this.includeThumbnail() &&
            viz === ChartType.GALLERY && { name: 'largeThumbnailUrl', type: 'ANY_VALUE' },
          this.includeThumbnail() &&
            viz === ChartType.GALLERY && { name: 'assetType', type: 'DIMENSION' },
          { name: modelData.breakdown, type: 'DIMENSION' },
          ...modelData.vizAttributes[viz].map((it) => ({ name: it, type: 'DIMENSION' })),
          ...modelData.vizMeasurements[viz].map((it) => ({ name: it })),
          viz == ChartType.LINE && { name: 'dateStart', type: 'DIMENSION' },
          { name: 'countAdId' }
        ].filter(Boolean) as FieldQuery[],
        filters: [...modelData.filters].filter(Boolean),
        sort: [
          ...modelData.sort.map((it) => ({
            name: it.field,
            type: 'SORT',
            direction: it.direction
          }))
        ],
        dateRange: {
          start: modelData.period.start.toString(),
          end: modelData.period.end.toString()
        }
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
  // need to rewrite this better, but works as a POC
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
