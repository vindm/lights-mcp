import { getLocalTimeZone, parseDate, today } from '@internationalized/date';
import { AdBreakdownModelValue, AdBreakdownStats } from '#/src/types/AdBreakdownModel';
import { Workspace } from '#/src/types/Workspace';
import { BAR_METRICS_LIMIT } from '#/src/components/visualizations/BarChart/utils';
import { LINE_METRICS_LIMIT } from '#/src/components/visualizations/LineChart/uitls';
import { GALLERY_METRICS_LIMIT } from '#/src/components/visualizations/GalleryChart/utils';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';

export function createPeriod(period: { start: string; end: string }) {
  return { start: parseDate(period.start), end: parseDate(period.end) };
}

export function createInterval(days: number) {
  const t = today(getLocalTimeZone());
  return { start: t.subtract({ days }), end: t };
}

export function buildModelSpecs(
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

  const config = (initValue.config || {}) as AdBreakdownStats['config'];
  const columns = (initValue.columns || []) as AdBreakdownStats['columns'];
  const visualizations = (initValue.visualizations || {}) as AdBreakdownStats['visualizations'];

  if (columns.every((column) => column.propertyName !== config.breakdown)) {
    columns.push({
      propertyName: config.breakdown,
      name: null,
      timeBucket: null,
      aggregationType: null
    });
  }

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

    config,
    columns,
    visualizations
  };
}
