import React, { useCallback } from 'react';
import { BarChartLayout } from '#/src/components/visualizations/BarChart/BarChartLayout';
import { MeasurementsSelect } from '#/src/components/visualizations/BarChart/MeasurementsSelect';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import { AxesSettings } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const BarChartWrapper = React.memo(
  (
    props: ChartProps &
      Omit<IVisualizationData, 'visualization' | 'keys' | 'measurements'> & {
        stacked?: boolean;
        selectedVisualization: ChartType;
        setChartType: AdBreakdownModel['setChartType'];
        allColumns: AdBreakdownSpecsColumn[];
      }
  ) => {
    const {
      id,
      width,
      height,
      countAdId,
      stacked,
      adsAccount,
      settingsModel,
      allColumns,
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
      loadedBreakdown,
      showPlaceholder,
      includeThumbnail,
      xAxisColumns,
      yAxisColumns,
      selectedRows,
      selectedColumns,
      setSelectedColumns,
      setChartType,
      selectedVisualization,
      measurementOptions,
      openData,
      openMedia
    } = props;

    const focusedAxes = useVisualizationFocusedAxesState();

    const focusedSeriesAxisKey = focusedAxes.focusedSeriesAxisKey;
    const focusedXAxisKey = focusedAxes.focusedXAxisKey;

    const { rowColorScale, columnColorScale } = useVisualizationColorScales({
      selectedRows,
      selectedColumns,
      showPlaceholder,
      getAxisFocusedKey: focusedAxes.getAxisFocusedKey,
      selectedVisualization
    });

    const setFocusedSeriesAxisKey = useCallback(
      (focusedKey: any) => {
        focusedAxes.setAxisFocusedKey(AxisAssignment.SERIES, focusedKey);
      },
      [focusedAxes.setAxisFocusedKey]
    );

    const setFocusedXAxisKey = useCallback(
      (focusedKey: any) => {
        focusedAxes.setAxisFocusedKey(AxisAssignment.X, focusedKey);
      },
      [focusedAxes.setAxisFocusedKey]
    );

    return (
      <ChartLayout
        width={width}
        height={height}
        className='flex overflow-x-hidden overflow-y-hidden'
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
          <MeasurementsSelect
            colorScale={columnColorScale}
            allColumns={allColumns}
            value={selectedColumns}
            options={measurementOptions}
            onChange={setSelectedColumns}
          />
        }
      >
        <BarChartLayout
          id={id}
          data={data}
          stacked={stacked}
          settingsModel={settingsModel}
          adsAccount={adsAccount}
          showPlaceholder={showPlaceholder}
          width={width}
          height={height}
          countAdId={countAdId}
          loadedBreakdown={loadedBreakdown}
          includeThumbnail={includeThumbnail}
          xAxisColumns={xAxisColumns}
          yAxisColumns={yAxisColumns}
          selectedRows={selectedRows}
          colorScale={columnColorScale}
          xColorScale={rowColorScale}
          openData={openData}
          openMedia={openMedia}
          focusedSeriesAxisKey={focusedSeriesAxisKey}
          setFocusedSeriesAxisKey={setFocusedSeriesAxisKey}
          focusedXAxisKey={focusedXAxisKey}
          setFocusedXAxisKey={setFocusedXAxisKey}
        />
      </ChartLayout>
    );
  }
);
