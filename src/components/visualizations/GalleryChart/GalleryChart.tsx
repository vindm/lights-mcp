import React from 'react';
import { classNames } from '#/packages/ui';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { GallerySnippet } from '#/src/components/visualizations/GalleryChart/GallerySnippet';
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
    isDataError,
    isDataEmpty,
    isDataLoading,
    isDataSyncCompleted,
    dataSyncPercentage,
    openData,
    openMedia
  } = props;

  const {
    isLoading,
    isProcessing,
    data: loadedData,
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
    setSelectedColumns,
    adsAccountId,
    settingsModel
  } = useVisualizationData({
    model,
    publicMode,
    disabled: isDataEmpty || isDataError
  });

  const { modelFields } = useModelFields(adsAccountId);
  const measurementOptions = getMeasurementOptions(modelFields);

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

  return (
    <ChartLayout
      width={width}
      height={height}
      style={data?.length ? { height: 'auto', minHeight: height } : undefined}
      setChartType={model.setChartType}
      selectedChartType={ChartType.GALLERY}
      isLoading={isLoading}
      isProcessing={isProcessing}
      isError={isError}
      isEmpty={isEmpty}
      isEmptyFiltered={isEmptyFiltered}
      showPlaceholder={showPlaceholder}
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
    >
      <div
        className={classNames('grid gap-4 py-4')}
        style={{
          gridTemplateColumns: `repeat(${itemsPerRow}, minmax(0, 1fr))`
        }}
      >
        {xKey &&
          data?.map((item) => (
            <GallerySnippet
              key={item[xKey]}
              item={item}
              keys={keys}
              xKey={xKey}
              adsAccountId={adsAccountId}
              includeThumbnail={includeThumbnail}
              showPlaceholder={showPlaceholder}
              openMedia={openMedia}
              openData={openData}
            />
          ))}
      </div>
    </ChartLayout>
  );
};
