import React, { useContext, useEffect } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import { useChatWithDataContext } from '#/src/components/ChatWithData/hooks/useChatWithDataContext';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import { AxesSettings } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartLayout } from '#/src/components/visualizations/LineChart/LineChartLayout';
import { LineChartMeasurementSelect } from '#/src/components/visualizations/LineChart/LineChartMeasurementSelect';
import { TimeBucketSelect } from '#/src/components/visualizations/LineChart/TimeBucketSelect';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';
import { AdBreakdownModel, AdBreakdownSpecsPeriod, TimeBucket } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const LineChartWrapper = React.memo(
  (
    props: Omit<ChartProps, 'data'> &
      Omit<IVisualizationData, 'visualization' | 'keys' | 'measurements'> & {
        stacked?: boolean;
        selectedVisualization: ChartType;
        setChartType: AdBreakdownModel['setChartType'];
        timeBucket?: TimeBucket | null;
        onTimeBucketChange: (timeBucket: TimeBucket | null) => void;
        datePeriod: AdBreakdownSpecsPeriod | null;
        countByBreakdown?: Map<string, number>;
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
      countByBreakdown,
      setChartType,
      settingsModel,
      adsAccountIds,
      timeBucket,
      setSelectedColumns,
      onTimeBucketChange,
      disableUI,
      disableScales,
      datePeriod,
      isStatic,
      isWidget
    } = props;

    const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);
    const { setModelFields } = useChatWithDataContext();
    const measurementOptions = getMeasurementOptions(modelFields);

    useEffect(() => {
      setModelFields(modelFields);
    }, [modelFields, setModelFields]);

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
        chartOptions={
          <div className={'flex flex-1 items-center justify-start gap-x-2'}>
            <LineChartMeasurementSelect
              selectedColumns={selectedColumns}
              setSelectedColumns={setSelectedColumns}
              options={measurementOptions}
            />
            <TimeBucketSelect value={timeBucket} onChange={onTimeBucketChange} />
          </div>
        }
        disableUI={disableUI}
        disableScales={disableScales}
        isStatic={isStatic}
        isWidget={isWidget}
      >
        <LineChartLayout
          id={id}
          data={data}
          keys={selectedRows || EMPTY_ARR}
          stacked={stacked}
          settingsModel={settingsModel}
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
          countByBreakdown={countByBreakdown}
          selectedRows={selectedRows}
          selectedColumns={selectedColumns}
          colorScale={rowColorScale}
          xColorScale={columnColorScale}
          timeBucket={timeBucket || undefined}
          openData={openData}
          openMedia={openMedia}
          datePeriod={datePeriod}
        />
      </ChartLayout>
    );
  }
);

const EMPTY_ARR = [];
