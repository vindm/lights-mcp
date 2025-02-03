import { useMemo, useState } from 'react';

export const useTableFieldsWitCompare = (props) => {
  const { modelData, dataFields } = props;

  const [compareMetrics, setCompareMetrics] = useState({});
  const withCompare = modelData.config.comparePeriod || modelData.config.compareTimeRangeType;

  return {
    fields: dataFields,
    withCompare,
    compareMetrics,
    setCompareMetrics
  };
};
