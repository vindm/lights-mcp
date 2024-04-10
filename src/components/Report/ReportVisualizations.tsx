import React, { useMemo } from 'react';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { BarChart } from '#/src/components/visualizations/BarChart/BarChart';
import { GalleryChart } from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { LineChart } from '#/src/components/visualizations/LineChart/LineChart';
import { useTableQueryResult } from '#/src/components/visualizations/useTableQueryResult';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const ReportVisualizations: React.FC<{
  model: AdBreakdownModel;
  loading?: boolean;
  disabled?: boolean;
  width: number;
  height: number;
  countAdId?: number;
  openData?: (data: any) => void;
  openMedia?: (data: any) => void;
}> = (props) => {
  const {
    model,
    loading: isReportLoading,
    disabled,
    width,
    height = 450,
    countAdId,
    openData,
    openMedia
  } = props;

  const modelValue = model.modelData;
  const selectedVisualization = modelValue.config?.selectedVisualization;

  const { data: modelFields } = useModelFieldsQuery(model.modelData.config?.adsAccountId);
  const measurementOptions = useMemo(() => getMeasurementOptions(modelFields), [modelFields]);

  const {
    data: queryResult,
    pagination,
    handlePaginationChange,
    isError,
    isLoading,
    selectedRowsLimit,
    selectedColumnsLimit
  } = useTableQueryResult({
    model,
    disabled
  });

  return (
    <div>
      {selectedVisualization === ChartType.BAR && !isReportLoading && (
        <BarChart
          model={model}
          modelFields={modelFields}
          measurementOptions={measurementOptions}
          width={width}
          height={height}
          isError={isError}
          isLoading={isLoading}
          disabled={disabled}
          countAdId={countAdId}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      )}

      {selectedVisualization === ChartType.LINE && !isReportLoading && (
        <LineChart
          model={model}
          modelFields={modelFields}
          measurementOptions={measurementOptions}
          width={width}
          height={height}
          isError={isError}
          isLoading={isLoading}
          disabled={disabled}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      )}

      {selectedVisualization === ChartType.GALLERY && !isReportLoading && (
        <GalleryChart
          model={model}
          modelFields={modelFields}
          measurementOptions={measurementOptions}
          width={width}
          height={height}
          isError={isError}
          isLoading={isLoading}
          disabled={disabled}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      )}

      <div className='mt-6 -mr-10'>
        <AdBreakdownTable
          model={model}
          modelFields={modelFields}
          measurementOptions={measurementOptions}
          queryResult={queryResult}
          isLoading={isLoading}
          selectedRowsLimit={selectedRowsLimit}
          selectedColumnsLimit={selectedColumnsLimit}
          pagination={pagination}
          onPaginationChange={handlePaginationChange}
          width={width}
          disabled={disabled}
          countAdId={countAdId}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      </div>
    </div>
  );
};
