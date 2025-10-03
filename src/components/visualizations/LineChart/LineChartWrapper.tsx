import React, { useMemo } from 'react';
import { AdBreakdownModel, TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import { AxesSettings } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartLayout } from '#/src/components/visualizations/LineChart/LineChartLayout';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';
import { LineChartOptions } from './LineChartOptions';

export const LineChartWrapper = (
  props: Omit<ChartProps, 'data'> &
    Omit<IVisualizationData, 'visualization' | 'keys' | 'measurements'> & {
      stacked?: boolean;
      gradient?: boolean;
      positive?: boolean;
      selectedVisualization: ChartType;
      setChartType: AdBreakdownModel['setChartType'];
      timeBucket?: TimeBucket | null;
      onTimeBucketChange: (timeBucket: TimeBucket | null) => void;
      countByBreakdown?: Map<string, number>;
    }
) => {
  const {
    id,
    width,
    height,
    countAdId,
    stacked,
    gradient,
    positive,
    isDataEmpty,
    isDataError,
    isDataLoading,
    isDataSyncCompleted,
    dataSyncPercentage,
    isLoading,
    isProcessing,
    data,
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    seriesAxisColumns,
    selectedRows,
    selectedColumns: initialSelectedColumns,
    selectedVisualization,
    countByBreakdown,
    setChartType,
    settingsModel,
    adsAccountIds,
    timeBucket,
    setSelectedColumns,
    openMedia,
    openData,
    onExclude,
    onExcludeOthers,
    focusedSeriesAxisKey,
    setFocusedAxisKey,
    model,
    publicMode
  } = props;

  const multipleLineMetricsMode =
    selectedVisualization === ChartType.LINE_STACKED ||
    (selectedRows?.length && selectedRows?.length > 1);

  const selectedColumns = multipleLineMetricsMode
    ? initialSelectedColumns?.slice(0, 1)
    : initialSelectedColumns;

  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const measurementOptions = useMemo(() => getMeasurementOptions(modelFields), [modelFields]);

  const { rowColorScale, columnColorScale } = useVisualizationColorScales({
    rows: selectedRows,
    columns: selectedColumns,
    showPlaceholder,
    selectedVisualization,
    modelFieldsMap
  });

  const currency = model.modelData.config.convertToCurrency ?? model?.adsAccounts?.[0]?.currency;

  return (
    <ChartLayout
      id={id}
      width={width}
      height={height}
      className='overflow-x-auto scrollbar'
      selectedChartType={selectedVisualization}
      isLoading={isLoading}
      isProcessing={isProcessing || showPlaceholder}
      isError={isError}
      isEmpty={isEmpty}
      isEmptyFiltered={isEmptyFiltered}
      noColumns={selectedColumns?.length === 0}
      noRows={selectedRows?.length === 0}
      rowColorScale={rowColorScale}
      columnColorScale={columnColorScale}
      adsAccountIds={adsAccountIds}
      isDataEmpty={isDataEmpty}
      isDataError={isDataError}
      isDataLoading={isDataLoading}
      isDataSyncCompleted={isDataSyncCompleted}
      dataSyncPercentage={dataSyncPercentage}
      setChartType={setChartType}
      settingsModel={settingsModel}
      settingsComponent={AxesSettings}
      timeBucket={timeBucket}
      chartOptions={
        <LineChartOptions
          selectedColumns={selectedColumns}
          setSelectedColumns={setSelectedColumns}
          measurementOptions={measurementOptions}
          publicMode={publicMode}
          modelFieldsMap={modelFieldsMap}
          columnColorScale={columnColorScale}
          multipleLineMetricsMode={multipleLineMetricsMode}
        />
      }
      currency={currency}
      model={model}
    >
      <LineChartLayout
        id={id}
        data={data}
        gradient={gradient}
        positive={positive}
        stacked={stacked}
        settingsModel={settingsModel}
        measurementOptions={measurementOptions}
        showPlaceholder={showPlaceholder}
        width={width}
        height={height}
        countAdId={countAdId}
        includeThumbnail={includeThumbnail}
        xAxisColumns={xAxisColumns}
        yAxisColumns={yAxisColumns}
        seriesAxisColumns={seriesAxisColumns}
        countByBreakdown={countByBreakdown}
        selectedRows={selectedRows}
        selectedColumns={selectedColumns}
        colorScale={
          selectedColumns?.length && selectedColumns?.length > 1 ? columnColorScale : rowColorScale
        }
        xColorScale={columnColorScale}
        timeBucket={timeBucket || undefined}
        openData={openData}
        openMedia={openMedia}
        onExclude={onExclude}
        onExcludeOthers={onExcludeOthers}
        focusedSeriesAxisKey={focusedSeriesAxisKey}
        setFocusedAxisKey={setFocusedAxisKey}
        multipleLineMetricsMode={multipleLineMetricsMode}
      />
    </ChartLayout>
  );
};
