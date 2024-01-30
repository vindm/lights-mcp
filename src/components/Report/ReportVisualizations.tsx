import React, { useMemo } from 'react';
import { LoaderOverlay, useWhyDidYouUpdate } from '#/packages/ui';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { useVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationMeasurements } from '#/src/components/visualizations/useVisualizationMeasurements';
import BarChart from '#/src/components/visualizations/BarChart/BarChart';
import LineChart from '#/src/components/visualizations/LineChart/LineChart';
import GalleryChart from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { ChartLayout } from '#/src/components/visualizations/ChartLayout';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { getMeasurementOptions } from '#/src/components/metrics/utils';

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

  const { data: modelFields } = useModelFieldsQuery(modelValue.config?.adsAccountId);

  const measurementOptions = useMemo(() => getMeasurementOptions(modelFields), [modelFields]);

  const {
    data: tableData,
    isLoading,
    visualizedItemsLimit,
    visualizedItemsColorScale
  } = useVisualizationData({ model });

  const {
    visualizedMeasurements,
    visualizedMeasurementsLimit,
    visualizedMeasurementsColorScale,
    handleVisualizedMetricsChanged
  } = useVisualizationMeasurements({ model });

  const isEmptyFiltered =
    !isLoading && !tableData?.result.length && modelValue.config.filters?.length > 0;

  return (
    <div>
      {/*{isReportLoading || !selectedVisualization ? (*/}
      {/*  <ChartLayout chartOptions={<MetricsTagsPlaceholder count={1} />}>*/}
      {/*    <div style={{ minHeight: height }} className={'relative'}>*/}
      {/*      <LoaderOverlay isLoading={isReportLoading} duration={5} />*/}
      {/*    </div>*/}
      {/*  </ChartLayout>*/}
      {/*) : null}*/}

      {selectedVisualization === ChartType.BAR && !isReportLoading && (
        <BarChart
          model={model}
          modelFields={modelFields || []}
          isEmptyFiltered={isEmptyFiltered}
          isModelUpdating={isLoading || isReportLoading}
          measurementOptions={measurementOptions}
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

      {selectedVisualization === ChartType.LINE && !isReportLoading && (
        <LineChart
          model={model}
          modelFields={modelFields}
          isEmptyFiltered={isEmptyFiltered}
          isModelUpdating={isLoading}
          measurementOptions={measurementOptions}
          visualizedItemsColorScale={visualizedItemsColorScale}
          onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
          width={width}
          height={height}
          disabled={disabled}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      )}

      {/*{selectedVisualization === ChartType.GALLERY && !isReportLoading && (*/}
      {/*  <GalleryChart*/}
      {/*    model={model}*/}
      {/*    modelFields={modelFields || []}*/}
      {/*    isEmptyFiltered={isEmptyFiltered}*/}
      {/*    isModelUpdating={isLoading}*/}
      {/*    measurementOptions={measurementOptions}*/}
      {/*    visualizedItemsColorScale={visualizedItemsColorScale}*/}
      {/*    visualizedMeasurementsColorScale={visualizedMeasurementsColorScale}*/}
      {/*    onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}*/}
      {/*    width={width}*/}
      {/*    height={height}*/}
      {/*    disabled={disabled}*/}
      {/*    openData={openData || openMedia}*/}
      {/*    openMedia={openMedia}*/}
      {/*  />*/}
      {/*)}*/}

      <div className='mt-6 -mr-10'>
        <AdBreakdownTable
          data={tableData?.result}
          disabled={disabled}
          countAdId={countAdId}
          loading={isLoading}
          model={model}
          modelFields={modelFields}
          width={width}
          visualizedItemsLimit={visualizedItemsLimit}
          visualizedItemsColorScale={visualizedItemsColorScale}
          measurementOptions={measurementOptions}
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
