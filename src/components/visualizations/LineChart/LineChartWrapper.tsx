import React, { useCallback } from 'react';
import { MenuKey, useWhyDidYouUpdate } from '#/packages/ui';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import { AxesSettings } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartLayout } from '#/src/components/visualizations/LineChart/LineChartLayout';
import { MeasurementSelect } from '#/src/components/visualizations/LineChart/MeasurementSelect';
import { TimeBucketSelect } from '#/src/components/visualizations/LineChart/TimeBucketSelect';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { AdBreakdownModel, AxisAssignment, TimeBucket } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const LineChartWrapper = React.memo(
  (
    props: ChartProps &
      Omit<IVisualizationData, 'visualization' | 'setSelectedColumns' | 'keys' | 'measurements'> & {
        stacked?: boolean;
        selectedVisualization: ChartType;
        setChartType: AdBreakdownModel['setChartType'];
        onMeasurementChange: (menuKey?: MenuKey) => void;
        timeBucket?: TimeBucket | null;
        onTimeBucketChange: (timeBucket: TimeBucket | null) => void;
      }
  ) => {
    const {
      id,
      width,
      height,
      openMedia,
      openData,
      countAdId,
      stacked,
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
      loadedBreakdown,
      includeThumbnail,
      xAxisColumns,
      yAxisColumns,
      seriesAxisColumns,
      selectedRows,
      selectedColumns,
      selectedVisualization,
      setChartType,
      settingsModel,
      adsAccount,
      measurementOptions,
      onMeasurementChange,
      timeBucket,
      onTimeBucketChange
    } = props;

    useWhyDidYouUpdate('LineChartWrapper', props);

    const focusedAxes = useVisualizationFocusedAxesState();

    const { rowColorScale, columnColorScale } = useVisualizationColorScales({
      selectedRows,
      selectedColumns,
      showPlaceholder,
      getAxisFocusedKey: focusedAxes.getAxisFocusedKey,
      selectedVisualization
    });

    const focusedSeriesAxisKey = focusedAxes.focusedSeriesAxisKey;
    const setFocusedSeriesAxisKey = useCallback(
      (focusedKey: any) => {
        focusedAxes.setAxisFocusedKey(AxisAssignment.SERIES, focusedKey);
      },
      [focusedAxes.setAxisFocusedKey]
    );

    return (
      <ChartLayout
        width={width}
        height={height}
        className='overflow-x-auto overflow-y-hidden'
        selectedChartType={selectedVisualization}
        isLoading={isLoading}
        isProcessing={isProcessing}
        isError={isError}
        isEmpty={isEmpty}
        isEmptyFiltered={isEmptyFiltered}
        selectedRows={selectedRows}
        selectedColumns={selectedColumns}
        adsAccount={adsAccount}
        isDataEmpty={isDataEmpty}
        isDataError={isDataError}
        isDataLoading={isDataLoading}
        isDataSyncCompleted={isDataSyncCompleted}
        dataSyncPercentage={dataSyncPercentage}
        setChartType={setChartType}
        settingsModel={settingsModel}
        settingsComponent={AxesSettings}
        chartOptions={
          <div className={'flex flex-1 items-center justify-start gap-x-2'}>
            <MeasurementSelect
              selectedColumn={selectedColumns?.[0]}
              setSelectedColumn={onMeasurementChange}
              options={measurementOptions}
            />
            <TimeBucketSelect value={timeBucket} onChange={onTimeBucketChange} />
          </div>
        }
      >
        <LineChartLayout
          id={id}
          data={data}
          keys={selectedRows || []}
          stacked={stacked}
          settingsModel={settingsModel}
          adsAccount={adsAccount}
          measurementOptions={measurementOptions}
          showPlaceholder={showPlaceholder}
          width={width}
          height={height}
          countAdId={countAdId}
          loadedBreakdown={loadedBreakdown}
          includeThumbnail={includeThumbnail}
          xAxisColumns={xAxisColumns}
          yAxisColumns={yAxisColumns}
          seriesAxisColumns={seriesAxisColumns}
          selectedRows={selectedRows}
          selectedColumns={selectedColumns}
          colorScale={rowColorScale}
          xColorScale={columnColorScale}
          timeBucket={timeBucket || undefined}
          openData={openData}
          openMedia={openMedia}
          focusedSeriesAxisKey={focusedSeriesAxisKey}
          setFocusedSeriesAxisKey={setFocusedSeriesAxisKey}
        />
      </ChartLayout>
    );
  }
);
