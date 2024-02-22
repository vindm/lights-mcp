import { objectHash } from '#/packages/ui/src/utils/objectHash';
import { AdBreakdownSpecs, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { appendColumn, createSeriesAxisColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';

export const getSpecsHash = (specs: Partial<AdBreakdownSpecs>) =>
  objectHash({
    config: specs.config,
    columns: specs.columns,
    visualizations: specs.visualizations
  });

export const shouldIncludeThumbnail = (breakdown: Breakdown) =>
  [Breakdown.AD_ID, Breakdown.AD_NAME, Breakdown.VIDEO_ASSET, Breakdown.IMAGE_ASSET].includes(
    breakdown
  );

export const compileVisualizationColumns = (
  columns: AdBreakdownSpecsColumn[],
  viz: ChartType,
  breakdown?: Breakdown
) => {
  const nextColumns = columns.filter(
    (col) => !['thumbnailUrl', 'largeThumbnailUrl', 'assetType'].includes(col.propertyName)
  );

  if (breakdown && shouldIncludeThumbnail(breakdown)) {
    ['thumbnailUrl'].forEach((field) => {
      appendColumn(nextColumns, createSeriesAxisColumn(field));
    });

    if (viz === ChartType.GALLERY) {
      ['assetType', 'largeThumbnailUrl'].filter(Boolean).forEach((field) => {
        appendColumn(nextColumns, createSeriesAxisColumn(field));
      });
    }
  }

  return nextColumns;
};
