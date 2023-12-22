/*
    This file translates a graphical representation of the ad breakdown into a BI query.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FieldQuery } from '../types/FieldQuery';
import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date';
import { Breakdown } from '#/src/types/Breakdown';
import { Workspace } from '#/src/types/Workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { BAR_METRICS_LIMIT } from '#/src/components/visualizations/BarChart/utils';
import { LINE_METRICS_LIMIT } from '#/src/components/visualizations/LineChart/uitls';
import { GALLERY_METRICS_LIMIT } from '#/src/components/visualizations/GalleryChart/utils';
import { objectHash } from '#/src/utils/objectHash';

export enum ChartType {
  BAR = 'BAR',
  LINE = 'LINE',
  TABLE = 'TABLE',
  GALLERY = 'GALLERY'
}

export enum Platform {
  ALL = 'ALL',
  META = 'META',
  TIKTOK = 'TIKTOK'
}

export interface AdBreakdownModelValue {
  workspaceId: string;
  adsAccountId?: string;
  selectedChartType: ChartType;
  period: any;
  breakdown: Breakdown;
  sort: { field: string; direction: string }[];
  filters: any;
  measurements: any;
  vizMeasurements: {
    [key: string]: string[];
  };
  vizAttributes: {
    [key: string]: string[];
  };
}

export interface AdBreakdownModel {
  modelData: AdBreakdownModelValue;
  setChartType(chartType: ChartType): void;
  setAdsAccountId(accountId: string): void;
  setPeriod(period: any, periodStart?: Date, periodEnd?: Date): void;
  setBreakdown(breakdown: string): void;
  setSorting(sort: { field: string; direction: string }[]): void;
  setFilters(filters: any[]): void;
  setMeasurements(measurements: any[]): void;
  setVizMeasurements(viz: string, attributes: string[]): void;
  setMultipleVizMeasurements(vizMeasurements: Record<string, string[]>): void;
  setVizAttributes(viz: string, attributes: string[]): void;
  includeThumbnail(): boolean;

  compileForViz(viz: ChartType): any;
  postProcessing?(result: any[]): any[];
}

const shouldIncludeThumbnail = (breakdown: Breakdown) =>
  [
    Breakdown.AD_ID,
    Breakdown.AD_NAME,
    Breakdown.ADSET_NAME,
    Breakdown.CAMPAIGN_NAME,
    Breakdown.VIDEO_ASSET,
    Breakdown.IMAGE_ASSET
  ].includes(breakdown);

function createDate(obj: any) {
  return new CalendarDate(obj.year, obj.month, obj.day);
}

export function createPeriod(period: any) {
  return { start: createDate(period.start), end: createDate(period.end) };
}

export function createInterval(days) {
  const t = today(getLocalTimeZone());
  return { start: t.subtract({ days }), end: t };
}

function init(
  initValue: Partial<AdBreakdownModelValue>,
  workspace: Workspace
): AdBreakdownModelValue {
  const barVizMeasurements = initValue.vizMeasurements?.BAR?.slice(0, BAR_METRICS_LIMIT);
  const lineVizMeasurements = initValue.vizMeasurements?.LINE?.slice(0, LINE_METRICS_LIMIT);
  const galleryVizMeasurements = initValue.vizMeasurements?.GALLERY?.slice(
    0,
    GALLERY_METRICS_LIMIT
  );
  const tableVizMeasurements = initValue.vizMeasurements?.TABLE;

  return {
    workspaceId: initValue.workspaceId || workspace.id,
    adsAccountId:
      initValue.adsAccountId ||
      (workspace.adsAccount.length > 0 ? workspace.adsAccount[0].id : undefined),
    period: initValue.period?.start ? createPeriod(initValue.period) : createInterval(14),
    breakdown: initValue.breakdown || Breakdown.AD_NAME,
    measurements: [
      { label: 'Spend', value: 'spend', type: 'sum' },
      { label: 'Clicks', value: 'clicks', type: 'sum' }
    ],
    filters: initValue.filters || [],
    sort: initValue.sort || [{ field: 'spend', direction: 'DESC' }],
    selectedChartType: initValue.selectedChartType || ChartType.BAR,
    vizMeasurements: {
      BAR: barVizMeasurements?.length ? barVizMeasurements : ['spend', 'clicks'],
      LINE: lineVizMeasurements?.length ? lineVizMeasurements : ['spend'],
      GALLERY: galleryVizMeasurements?.length ? galleryVizMeasurements : ['spend', 'clicks'],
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

function createAdBreakdownObj(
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

    setBreakdown(breakdown: string) {
      setValue({ ...modelData, breakdown });
    },

    setSorting(sort: { field: string; direction: string }[]) {
      setValue({ ...modelData, sort });
    },

    setFilters(filters: any[]) {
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
          { name: modelData.breakdown, type: 'DIMENSION' },
          ...modelData.vizAttributes[viz].map((it) => ({ name: it, type: 'DIMENSION' })),
          ...modelData.vizMeasurements[viz].map((it) => ({ name: it })),
          viz == ChartType.LINE && { name: 'dateStart', type: 'DIMENSION' },
          { name: 'countAdId' },
          ...modelData.sort.map((it) => ({
            name: it.field,
            type: 'SORT',
            direction: it.direction
          })),
          { name: 'spend', type: 'FILTER', sql: '$FIELD > 0' } //don't include non-spending ads, this should be filtered away in the model,
        ].filter(Boolean) as FieldQuery[],
        filters: modelData.filters,
        dateRange: {
          start: modelData.period.start.toString(),
          end: modelData.period.end.toString()
        }
      };
    }
  };
}

export function useAdBreakdownModel(modelData: any, updateFunction: any): AdBreakdownModel {
  // need to rewrite this better, but works as a POC
  const workspace = useWorkspace()[0] as Workspace;

  const modelDataRef = useRef(modelData);
  const [model, setModel] = useState<AdBreakdownModelValue>(init(modelData, workspace));

  useEffect(() => {
    if (objectHash(modelDataRef.current) !== objectHash(modelData)) {
      setModel(init(modelData, workspace));
      modelDataRef.current = modelData;
    }
  }, [modelData, workspace]);

  useEffect(() => {
    if (!modelData?.adsAccountId) {
      return;
    }

    console.log('save report');
    updateFunction(model);
  }, [model]);

  return useMemo(() => createAdBreakdownObj(model, setModel), [model]);
}
