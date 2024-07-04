import React, { useMemo } from 'react';
import { BarChartLayout } from '#/src/components/visualizations/BarChart/BarChartLayout';
import { MeasurementsSelect } from '#/src/components/visualizations/BarChart/MeasurementsSelect';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import { AxesSettings } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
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

    const { modelFieldsMap } = useModelFields(adsAccount?.id);

    const { rowColorScale, columnColorScale, placeholderColorScale } = useVisualizationColorScales({
      rows: selectedRows,
      columns: selectedColumns,
      showPlaceholder,
      selectedVisualization,
      modelFieldsMap
    });

    const chartOptions = useMemo(
      () => (
        <MeasurementsSelect
          colorScale={columnColorScale}
          allColumns={allColumns}
          value={selectedColumns}
          options={measurementOptions}
          onChange={setSelectedColumns}
        />
      ),
      [columnColorScale, allColumns, selectedColumns, measurementOptions, setSelectedColumns]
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
        chartOptions={chartOptions}
        columnColorScale={columnColorScale}
        rowColorScale={rowColorScale}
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
        />
      </ChartLayout>
    );
  }
);
