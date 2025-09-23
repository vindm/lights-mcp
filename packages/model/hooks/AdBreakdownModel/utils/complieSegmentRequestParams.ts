import { format } from 'date-fns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsFilter,
  AdBreakdownSpecsSegment
} from '#/packages/model/types/AdBreakdownModel';
import { CUSTOM_LAST_UNIT_MS } from '#/src/components/filters/date-range/consts';
import { LOGICAL_OPERATOR, NUMERIC_COMPARISON } from '#/src/components/filters/filter/enums';
import { createBaseColumn } from './columns';

export const compileSegmentRequestParams = ({
  segment,
  modelData
}: {
  segment?: AdBreakdownSpecsSegment;
  modelData?: AdBreakdownSpecs;
}) => {
  if (!segment || !modelData) {
    return modelData;
  }

  let launchDateFilter: AdBreakdownSpecsFilter | null = null;

  if (segment?.launchDateWithin && segment.launchDateWithin.n && segment.launchDateWithin.unit) {
    const now = Number(new Date());
    const diff =
      segment.launchDateWithin.n * CUSTOM_LAST_UNIT_MS[segment.launchDateWithin.unit] * 1000;
    const compareDate = now - diff;
    launchDateFilter = {
      operator: LOGICAL_OPERATOR.AND,
      conditions: [
        {
          propertyName: 'launchDate',
          operator: NUMERIC_COMPARISON.GREATER_THAN,
          value: format(compareDate, 'yyyy-MM-dd')
        }
      ]
    };
  }

  const segmentModelData = {
    ...modelData,
    columns: [...(modelData.columns || []), createBaseColumn('largeThumbnailUrl')],
    config: {
      ...modelData.config,
      filters: [
        ...(modelData.config?.filters || []),
        ...(segment?.filters || []),
        launchDateFilter
      ].filter(Boolean)
    }
  };

  return segmentModelData;
};
