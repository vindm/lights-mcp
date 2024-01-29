import {
  AdBreakdownModel,
  AdBreakdownModelValue,
  AdBreakdownStatsColumn,
  AdBreakdownStatsFilter,
  AdBreakdownStatsPeriod,
  AdBreakdownStatsSort,
  AdBreakdownStatsVisualization
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { Breakdown } from '#/src/types/Breakdown';
import { FieldQuery } from '#/src/types/FieldQuery';

export const shouldIncludeThumbnail = (breakdown: Breakdown) =>
  [Breakdown.AD_ID, Breakdown.AD_NAME, Breakdown.VIDEO_ASSET, Breakdown.IMAGE_ASSET].includes(
    breakdown
  );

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
