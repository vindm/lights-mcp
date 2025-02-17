import { useState } from 'react';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { getCompareDateRangeLabel } from '#/src/utils/date/getDateRangeLabel';

export const useTableComparison = (props) => {
  const { model } = props;
  const { modelData } = model;

  const [compareMetrics, setCompareMetrics] = useState({});
  const withCompare = modelData.config.comparePeriod || modelData.config.compareTimeRangeType;

  const compareDateRangeLabel =
    getCompareDateRangeLabel(
      createPeriod(modelData.config.period, modelData.config.timeRangeType),
      modelData.config.comparePeriod,
      modelData.config.compareTimeRangeType,
      {}
    ) || '';

  return { withCompare, compareMetrics, setCompareMetrics, compareDateRangeLabel };
};
