import React, { useMemo } from 'react';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import { BarChartLayout } from '#/src/components/visualizations/BarChart/BarChartLayout';
import { MeasurementsSelect } from '#/src/components/visualizations/BarChart/MeasurementsSelect';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import { AxesSettings } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';

export const BarChartWrapper = (
  props: Omit<ChartProps, 'data'> &
    Omit<IVisualizationData, 'visualization' | 'keys' | 'measurements'> & {
      stacked?: boolean;
      selectedVisualization: ChartType;
      setChartType: AdBreakdownModel['setChartType'];
    }
) => {
  const {
    id,
    width,
    height,
    countAdId,
    stacked,
    adsAccountIds,
    settingsModel,
    data,
    isError,
    isEmpty,
    isEmptyFiltered,
    isLoading,
    isProcessing,
    isDataEmpty,
    isDataError,
    isDataLoading,
    isDataSyncCompleted,
    dataSyncPercentage,
    showPlaceholder,
    includeThumbnail,
    xAxisColumns,
    selectedRows,
    selectedColumns,
    setSelectedColumns,
    setChartType,
    selectedVisualization,
    isWidget,
    disableScales,
    openData,
    openMedia,
    onExclude,
    size = disableScales ? 'xs' : isWidget ? 'sm' : 'md',
    focusedXAxisKey,
    focusedSeriesAxisKey,
    setFocusedAxisKey,
    model,
    disabled
  } = props;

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
      size={size}
      width={width}
      height={height}
      className='flex overflow-x-hidden overflow-y-hidden'
      selectedChartType={selectedVisualization}
      isLoading={isLoading}
      isProcessing={isProcessing || showPlaceholder}
      isError={isError}
      isEmpty={isEmpty}
      isEmptyFiltered={isEmptyFiltered}
      noColumns={selectedColumns?.length === 0}
      noRows={false}
      adsAccountIds={adsAccountIds}
      isDataEmpty={isDataEmpty}
      isDataError={isDataError}
      isDataLoading={isDataLoading}
      isDataSyncCompleted={isDataSyncCompleted}
      dataSyncPercentage={dataSyncPercentage}
      setChartType={setChartType}
      settingsModel={settingsModel}
      columnColorScale={columnColorScale}
      rowColorScale={rowColorScale}
      settingsComponent={AxesSettings}
      chartOptions={
        <MeasurementsSelect
          colorScale={columnColorScale}
          value={selectedColumns}
          options={measurementOptions}
          onChange={setSelectedColumns}
          disabled={disabled}
          readOnly={disabled}
          modelFieldsMap={modelFieldsMap}
        />
      }
      currency={currency}
      model={model}
    >
      <BarChartLayout
        data={data}
        stacked={stacked}
        settingsModel={settingsModel}
        showPlaceholder={showPlaceholder}
        width={width}
        height={height}
        countAdId={countAdId}
        includeThumbnail={includeThumbnail}
        xAxisColumns={xAxisColumns}
        selectedRows={selectedRows}
        selectedColumns={selectedColumns}
        colorScale={columnColorScale}
        xColorScale={rowColorScale}
        openData={openData}
        openMedia={openMedia}
        onExclude={onExclude}
        focusedXAxisKey={focusedXAxisKey}
        focusedSeriesAxisKey={focusedSeriesAxisKey}
        setFocusedAxisKey={setFocusedAxisKey}
      />
    </ChartLayout>
  );
};
