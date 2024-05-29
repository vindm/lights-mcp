import React from 'react';
import { classNames } from '#/packages/ui';
import { GallerySnippet } from '#/src/components/visualizations/GalleryChart/GallerySnippet';
import { ChartProps } from '#/src/components/visualizations/types';
import { useVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { MeasurementsSelect } from './MeasurementsSelect';
import { usePlaceholder } from './usePlaceholder';
import { ChartLayout } from '../ChartLayout';

export const GalleryChart = (
  props: ChartProps & {
    model: AdBreakdownModel;
  }
) => {
  const {
    model,
    modelFields,
    measurementOptions,
    countAdId,
    width,
    height,
    disabled,
    data: tableData,
    isDataError,
    isDataEmpty,
    isDataLoading,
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
    setSelectedColumns
  } = useVisualizationData({
    model,
    disabled
  });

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
      selectedRows={selectedRows}
      selectedColumns={selectedColumns}
      data={tableData}
      isDataEmpty={isDataEmpty}
      isDataError={isDataError}
      isDataLoading={isDataLoading}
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
        {data?.map((item) => (
          <GallerySnippet
            key={item[xKey]}
            item={item}
            keys={keys}
            xKey={xKey}
            adsAccountId={model.modelData.config.adsAccountId}
            modelFields={modelFields}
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
