import React from 'react';
import { FormField, classNames } from '#/packages/ui';
import {
  XAxisSettings,
  YAxisSettings
} from '#/src/components/visualizations/BarChart/AxisSettings';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { GallerySnippet } from '#/src/components/visualizations/GalleryChart/GallerySnippet';
import { useVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useChartSettingsModel } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import {
  AdBreakdownChartSettingsModel,
  XAxisType,
  YAxisType
} from '#/src/types/AdBreakdownChartSettingsModel';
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

  const settingsModel = useChartSettingsModel({ model });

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
      isEmpty={isEmpty}
      isEmptyFiltered={isEmptyFiltered}
      showPlaceholder={showPlaceholder}
      selectedRows={selectedRows}
      selectedColumns={selectedColumns}
      data={tableData}
      isDataEmpty={isDataEmpty}
      isDataError={isDataError}
      isDataLoading={isDataLoading}
      settingsModel={settingsModel}
      settingsComponent={Settings}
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

const Settings = (props: { settingsModel: AdBreakdownChartSettingsModel }) => {
  const { settingsModel } = props;

  return (
    <>
      <div className={'divide-y space-y-4'}>
        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>X-Axis</span>}
          className={'pt-4 gap-y-4 font-bold'}
        >
          <XAxisSettings settingsModel={settingsModel} type={XAxisType.TOP} />
        </FormField>

        <FormField
          label={<span className={'text-sm font-medium text-gray-600'}>Left Y-Axis</span>}
          className={'pt-4 gap-y-4'}
        >
          <YAxisSettings settingsModel={settingsModel} type={YAxisType.LEFT} />
        </FormField>
      </div>
    </>
  );
};
