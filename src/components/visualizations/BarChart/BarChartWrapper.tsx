import React from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import { BarChartLayout } from '#/src/components/visualizations/BarChart/BarChartLayout';
import { MeasurementsSelect } from '#/src/components/visualizations/BarChart/MeasurementsSelect';
import { ChartContextProvider } from '#/src/components/visualizations/Chart/ChartContextProvider';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import { AxesSettings } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const BarChartWrapper = React.memo(
  (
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
      loadedBreakdown,
      showPlaceholder,
      includeThumbnail,
      xAxisColumns,
      selectedRows,
      selectedColumns,
      setSelectedColumns,
      setChartType,
      selectedVisualization,
      isStatic,
      isWidget,
      disableUI,
      disableScales,
      openData,
      openMedia,
      onExclude,
      size = disableScales ? 'xs' : isWidget ? 'sm' : 'md'
    } = props;

    const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);
    const measurementOptions = getMeasurementOptions(modelFields);

    const { rowColorScale, columnColorScale } = useVisualizationColorScales({
      rows: selectedRows,
      columns: selectedColumns,
      showPlaceholder,
      selectedVisualization,
      modelFieldsMap
    });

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
        noRows={selectedRows?.length === 0}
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
          />
        }
        isStatic={isStatic}
        isWidget={isWidget}
        disableUI={disableUI}
        disableScales={disableScales}
        currency={data?.[0]?.currency}
      >
        <BarChartLayout
          data={data}
          stacked={stacked}
          settingsModel={settingsModel}
          showPlaceholder={showPlaceholder}
          width={width}
          height={height}
          countAdId={countAdId}
          loadedBreakdown={loadedBreakdown}
          includeThumbnail={includeThumbnail}
          xAxisColumns={xAxisColumns}
          selectedRows={selectedRows}
          selectedColumns={selectedColumns}
          colorScale={columnColorScale}
          xColorScale={rowColorScale}
          openData={openData}
          openMedia={openMedia}
          onExclude={onExclude}
        />
      </ChartLayout>
    );
  }
);
