import {
  appendColumn,
  createBaseColumn,
  createSeriesAxisColumn,
  createXAxisColumn
} from '#/src/hooks/AdBreakdownModel/utils/columns';
import { shouldIncludeThumbnail } from '#/src/hooks/AdBreakdownModel/utils/index';
import { AdBreakdownSpecs, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';

export const compileRequestFields = (
  columns: AdBreakdownSpecsColumn[],
  selectedChart: ChartType,
  config?: AdBreakdownSpecs['config']
) => {
  const breakdown = config?.breakdown;
  const nextColumns = columns.filter(
    (col) =>
      ![
        'dateStart',
        'thumbnailUrl',
        'largeThumbnailUrl',
        breakdown === 'assetType' && selectedChart !== ChartType.GALLERY ? null : 'assetType'
      ]
        .filter(Boolean)
        .includes(col.propertyName)
  );

  const append = (column?: AdBreakdownSpecsColumn | null) => appendColumn(nextColumns, column);

  // time bucket
  if (selectedChart !== ChartType.TABLE) {
    const withDateStart = selectedChart === ChartType.LINE || selectedChart === ChartType.AREA;

    if (withDateStart) {
      append(
        createXAxisColumn({
          propertyName: 'dateStart',
          timeBucket: getTimeBucketByRangeType(config?.period, config?.timeRangeType)
        })
      );

      append(createSeriesAxisColumn(breakdown));
    } else {
      append(createXAxisColumn(breakdown));
    }
  }

  // asset
  if (breakdown && shouldIncludeThumbnail(breakdown)) {
    if (selectedChart === ChartType.TABLE) {
      append(createBaseColumn('thumbnailUrl'));
    } else {
      append(createSeriesAxisColumn('thumbnailUrl'));
    }

    if (selectedChart === ChartType.GALLERY) {
      ['assetType', 'largeThumbnailUrl'].filter(Boolean).forEach((field) => {
        append(createSeriesAxisColumn(field));
      });
    }
  } else if (selectedChart === ChartType.GALLERY && breakdown === 'assetType') {
    append(createSeriesAxisColumn('assetType'));
  }

  // count ads
  if (selectedChart === ChartType.TABLE) {
    append(createBaseColumn('countAdId'));
  } else {
    append(createSeriesAxisColumn('countAdId'));
  }

  return nextColumns;
};
