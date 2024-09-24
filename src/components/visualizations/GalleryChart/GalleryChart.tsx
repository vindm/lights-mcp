import React from 'react';
import { classNames } from '#/packages/ui';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { GallerySnippet } from '#/src/components/visualizations/GalleryChart/GallerySnippet';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { useVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useModelFields } from '#/src/hooks/useModelFields';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { MeasurementsSelect } from './MeasurementsSelect';
import { usePlaceholder } from './usePlaceholder';
import { ChartLayout } from '../Chart/ChartLayout';

export const GalleryChart = (
  props: ChartProps & {
    model: AdBreakdownModel;
  }
) => {
  const {
    model,
    countAdId,
    width,
    height,
    publicMode,
    data: initialData,
    isDataError,
    isDataEmpty,
    isDataLoading,
    isDataSyncCompleted,
    dataSyncPercentage,
    selectedColumns: initialSelectedColumns,
    setSelectedColumns,
    openData,
    openMedia,
    disableUI
  } = props;

  const {
    data: loadedData,
    isProcessing,
    isLoading,
    isError,
    isEmpty,
    isEmptyFiltered,
    showPlaceholder,
    loadedBreakdown,
    includeThumbnail,
    xAxisColumns,
    yAxisColumns,
    selectedRows,
    selectedColumns,
    adsAccountId,
    settingsModel
  } = useVisualizationData({
    data: initialData,
    isDataLoading: isDataLoading,
    model,
    publicMode,
    disabled: isDataEmpty || isDataError,
    selectedColumns: initialSelectedColumns
  });

  const { modelFields, modelFieldsMap } = useModelFields(adsAccountId);
  const measurementOptions = getMeasurementOptions(modelFields);
  const selectedVisualization = model.modelData.config.selectedVisualization;

  const xKey = xAxisColumns?.[0] || loadedBreakdown;
  const yKeys = yAxisColumns || [];

  const itemsPerRow = Math.floor(width / 250);

  const placeholder = usePlaceholder({
    count: countAdId || selectedRows?.length || itemsPerRow,
    breakdown: (xKey || loadedBreakdown) as Breakdown,
    model
  });

  const keys = showPlaceholder ? placeholder.keys : yKeys;
  const data = (showPlaceholder ? placeholder.data : loadedData) as Record<string, any>[];

  const { columnColorScale } = useVisualizationColorScales({
    rows: selectedRows,
    columns: selectedColumns,
    showPlaceholder,
    selectedVisualization,
    modelFieldsMap
  });

  return (
    <ChartLayout
      width={width}
      height={height}
      style={data?.length ? { height: 'auto', minHeight: height } : undefined}
      setChartType={model.setChartType}
      selectedChartType={ChartType.GALLERY}
      isLoading={Boolean(isLoading)}
      isProcessing={isProcessing}
      isError={isError}
      isEmpty={isEmpty}
      isEmptyFiltered={isEmptyFiltered}
      noColumns={selectedColumns?.length === 0}
      noRows={selectedRows?.length === 0}
      adsAccountId={adsAccountId}
      isDataEmpty={isDataEmpty}
      isDataError={isDataError}
      isDataLoading={isDataLoading}
      isDataSyncCompleted={isDataSyncCompleted}
      dataSyncPercentage={dataSyncPercentage}
      settingsModel={settingsModel}
      chartOptions={
        <MeasurementsSelect
          selectedColumns={selectedColumns}
          setSelectedColumns={setSelectedColumns}
          options={measurementOptions}
        />
      }
      disableUI={disableUI}
    >
      <div
        className={classNames('grid gap-4 py-4')}
        data-testid='chart-gallery-chart'
        style={{
          gridTemplateColumns: `repeat(${itemsPerRow}, minmax(0, 1fr))`
        }}
      >
        {xKey &&
          data?.map((item, idx) => {
            return (
              <GallerySnippet
                key={item[xKey] + `-${idx}`}
                item={item}
                keys={keys}
                xKey={xKey}
                selectedColumns={selectedColumns}
                adsAccountId={adsAccountId}
                includeThumbnail={includeThumbnail}
                showPlaceholder={showPlaceholder}
                colorScale={columnColorScale}
                openMedia={openMedia}
                openData={openData}
              />
            );
          })}
      </div>
    </ChartLayout>
  );
};
