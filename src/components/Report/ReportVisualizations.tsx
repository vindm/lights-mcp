import React from 'react';
import { LoaderOverlay } from '#/packages/ui';
import { getMeasurementOptions, useModelFieldsQuery } from '#/src/api/datamodel';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { useVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationMeasurements } from '#/src/components/visualizations/useVisualizationMeasurements';
import BarChart from '#/src/components/visualizations/BarChart/BarChart';
import LineChart from '#/src/components/visualizations/LineChart/LineChart';
import GalleryChart from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { ChartType } from '#/src/types/ChartType';
import { ChartLayout } from '#/src/components/visualizations/ChartLayout';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';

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
  const selectedChartType = modelValue.selectedChartType;

  const { data: modelFields } = useModelFieldsQuery(modelValue.adsAccountId);

  const measurementOptions = getMeasurementOptions(modelFields);

  const {
    data: tableData,
    isLoading,
    visualizedItems,
    visualizedItemsLimit,
    visualizedItemsColorScale,
    handleVisualizedItemsChanged,
    handleAllVisualizedItemsChanged
  } = useVisualizationData({ model, selectedChartType, defaultSelectedCount: 8 });

  const {
    visualizedMeasurements,
    visualizedMeasurementsLimit,
    visualizedMeasurementsColorScale,
    handleVisualizedMetricsChanged
  } = useVisualizationMeasurements({ model, selectedChartType });

  const isEmptyFiltered = !isLoading && !tableData?.result.length && modelValue.filters?.length > 0;

  return (
    <div>
      {isReportLoading || !selectedChartType ? (
        <ChartLayout chartOptions={<MetricsTagsPlaceholder count={1} />}>
          <div style={{ minHeight: height }} className={'relative'}>
            <LoaderOverlay isLoading={isReportLoading} duration={5} />
          </div>
        </ChartLayout>
      ) : null}
      {selectedChartType === ChartType.BAR && !isReportLoading && (
        <BarChart
          model={model}
          modelFields={modelFields || []}
          isEmptyFiltered={isEmptyFiltered}
          isModelUpdating={isLoading || isReportLoading}
          measurementOptions={measurementOptions}
          visualizedItems={visualizedItems}
          visualizedItemsColorScale={visualizedItemsColorScale}
          visualizedMeasurementsColorScale={visualizedMeasurementsColorScale}
          onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
          width={width}
          height={height}
          disabled={disabled}
          countAdId={countAdId}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      )}
      {selectedChartType === ChartType.LINE && !isReportLoading && (
        <LineChart
          model={model}
          modelFields={modelFields || []}
          isEmptyFiltered={isEmptyFiltered}
          isModelUpdating={isLoading}
          measurementOptions={measurementOptions}
          visualizedItems={visualizedItems}
          visualizedItemsColorScale={visualizedItemsColorScale}
          onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
          width={width}
          height={height}
          disabled={disabled}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      )}
      {selectedChartType === ChartType.GALLERY && !isReportLoading && (
        <GalleryChart
          model={model}
          modelFields={modelFields || []}
          isEmptyFiltered={isEmptyFiltered}
          isModelUpdating={isLoading}
          measurementOptions={measurementOptions}
          visualizedItems={visualizedItems}
          visualizedItemsColorScale={visualizedItemsColorScale}
          visualizedMeasurementsColorScale={visualizedMeasurementsColorScale}
          onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
          width={width}
          height={height}
          disabled={disabled}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      )}

      <div className='mt-6 -mr-10'>
        <AdBreakdownTable
          data={tableData}
          disabled={disabled}
          countAdId={countAdId}
          loading={isLoading}
          model={model}
          modelFields={modelFields || []}
          width={width}
          visualizedItems={visualizedItems}
          visualizedItemsLimit={visualizedItemsLimit}
          visualizedItemsColorScale={visualizedItemsColorScale}
          onVisualizedItemsChanged={handleVisualizedItemsChanged}
          onAllVisualizedItemsChanged={handleAllVisualizedItemsChanged}
          measurementOptions={measurementOptions || []}
          visualizedMeasurements={visualizedMeasurements}
          visualizedMeasurementsLimit={visualizedMeasurementsLimit}
          visualizedMeasurementsColorScale={visualizedMeasurementsColorScale}
          onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      </div>
    </div>
  );
};
