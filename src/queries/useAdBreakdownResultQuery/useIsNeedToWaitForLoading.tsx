import isEqual from 'lodash.isequal';
import { useEffect, useMemo, useRef } from 'react';
import { deepDiffMapper } from '#/src/hooks/AdBreakdownModel/compareModelsValue';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';

export const useIsNeedToWaitForLoading = (props: {
  modelData: AdBreakdownSpecs;
  requestData: DynamicAdBreakdownSpecs | null;
  report?: ContentItem | ContentItemByPublicKey['item'];
  selectedChart?: ChartType;
}) => {
  const {
    modelData,
    query,
    report,
    requestData,
    selectedChart = modelData.config.selectedVisualization
  } = props;

  const lastReportRef = useRef(report);
  const lastRequestDataRef = useRef<DynamicAdBreakdownSpecs | null>(requestData);

  const needToWaitForLoading = useMemo(() => {
    if (selectedChart === ChartType.TABLE) {
      lastRequestDataRef.current = requestData;
      return true;
    }

    // with same base config
    if (
      !isEqual(
        {
          ...requestData,
          config: { ...requestData?.config, filters: lastReportRef.current?.specs.config.filters }
        },
        {
          ...lastRequestDataRef.current,
          config: {
            ...lastRequestDataRef.current?.config,
            filters: lastReportRef.current?.specs.config.filters
          }
        }
      )
    ) {
      console.log('needToWaitForLoading', 'diff config');
      lastRequestDataRef.current = requestData;
      return true;
    }

    // with same filters length
    if (requestData?.config.filters.length !== lastRequestDataRef.current?.config.filters.length) {
      console.log('needToWaitForLoading', 'diff filters length');
      lastRequestDataRef.current = requestData;
      return true;
    }

    // with all selected rows included (used as filter)
    if (
      !modelData.config.selectedRows?.every((key) =>
        lastReportRef.current?.specs.config.selectedRows?.includes(key)
      )
    ) {
      console.log('needToWaitForLoading', 'diff selectedRows');
      lastRequestDataRef.current = requestData;
      return true;
    }

    return false;
  }, [
    selectedChart,
    requestData,
    modelData.config.selectedRows,
    report?.specs.config.selectedRows,
    report?.specs.config.filters
  ]);

  useEffect(() => {
    if (query.data) {
      lastReportRef.current = report;
    }
  }, [query.data, report]);

  return needToWaitForLoading;
};
