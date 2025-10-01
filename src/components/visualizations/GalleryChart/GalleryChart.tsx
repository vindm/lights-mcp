import React, { useCallback, useMemo } from 'react';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { MetricsPresets } from '#/packages/metrics-presets/components/MetricsPresets';
import {
  type AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { isDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import { classNames } from '#/packages/ui';
import { ChartContextProvider } from '#/src/components/visualizations/Chart/ChartContextProvider';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { GallerySnippet } from '#/src/components/visualizations/GalleryChart/GallerySnippet';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { useVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';
import { GalleryChartSettings } from './GalleryChartSettings';
import { GalleryPagination } from './GalleryPagination';
import { MeasurementsSelect } from './MeasurementsSelect';
import { usePlaceholder } from './usePlaceholder';
import { ChartLayout } from '../Chart/ChartLayout';

export const GalleryChart = (
  props: ChartProps & {
    model: AdBreakdownModel;
  }
) => {
  const {
    id,
    model,
    countAdId,
    width,
    height = 400,
    publicMode,
    data: initialData,
    isDataError,
    isDataEmpty,
    isDataLoading,
    selectedColumns: initialSelectedColumns,
    setSelectedColumns,
    openData,
    openMedia,
    disabled,
    disableUI,
    disableScales,
    isStatic,
    isWidget,
    chartViewportRef,
    layoutMode,
    focusedExternally,
    focusedSeriesAxisKey,
    setFocusedAxisKey,
    reportType
  } = props;

  const {
    data: loadedData,
    isProcessing,
    isLoading,
    isError,
    isEmpty,
    isEmptyFiltered,
    isDataSyncCompleted,
    dataSyncPercentage,
    showPlaceholder,
    loadedBreakdowns,
    xAxisColumns,
    selectedRows,
    selectedColumns,
    adsAccountIds,
    settingsModel,
    onExclude
  } = useVisualizationData({
    data: initialData,
    isDataLoading,
    model,
    publicMode,
    enabled: !disabled,
    disabled: isDataEmpty || isDataError,
    selectedColumns: initialSelectedColumns,
    disableLoaderWithoutTable: disableScales || isWidget,
    reportType
  });

  const includeThumbnail = Boolean(
    settingsModel?.modelValue?.[AxisAssignment.X]?.[0]?.galleryThumbnails
  );

  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const measurementOptions = useMemo(() => getMeasurementOptions(modelFields), [modelFields]);
  const { selectedVisualization, period, timeRangeType, comparePeriod, compareTo } =
    model.modelData.config;

  const xKeys = xAxisColumns || loadedBreakdowns;

  const modelItemsPerRow = settingsModel?.modelValue?.X?.[0]?.itemsPerRow;

  const itemWidth = disableScales
    ? Math.max(width / 5, 24)
    : Math.min(Math.max(height - 32 - 24 - 48, 100), 250);

  const size = disableScales ? 'xs' : isWidget ? 'sm' : 'md';
  const _itemsPerRow = modelItemsPerRow || Math.max(1, Math.floor(width / itemWidth));
  const itemsPerRow = size === 'xs' ? Math.min(_itemsPerRow, 4) : _itemsPerRow;
  const placeholder = usePlaceholder({
    count: disableScales ? itemsPerRow * 2 : countAdId || selectedRows?.length || itemsPerRow,
    breakdowns: xKeys as Breakdown,
    model
  });

  const data = (showPlaceholder ? placeholder.data : loadedData) as Record<string, any>[];

  const { columnColorScale } = useVisualizationColorScales({
    rows: data.map((item) => buildDataAxisKey(item, xKeys)),
    columns: selectedColumns,
    showPlaceholder,
    selectedVisualization,
    modelFieldsMap
  });

  const GalleryLayout = size === 'sm' ? GallerySlider : GalleryGrid;
  const galleryCardsOrientation =
    settingsModel?.modelValue?.[AxisAssignment.X]?.[0]?.galleryCardsOrientation;

  const metricColumns = useMemo(
    () =>
      model.modelData.columns.filter(
        (c) => !modelFieldsMap || !isDimension(modelFieldsMap?.get(c.propertyName))
      ),
    [model.modelData.columns, modelFieldsMap]
  );

  const dimensionColumns = useMemo(
    () =>
      model.modelData.columns.filter(
        (c) => !modelFieldsMap || isDimension(modelFieldsMap?.get(c.propertyName))
      ),
    [model.modelData.columns, modelFieldsMap]
  );

  const handleMetricsChanged = useCallback(
    (nextColumns: AdBreakdownSpecsColumn[]) => {
      model.setColumns([...dimensionColumns, ...nextColumns]);
    },
    [dimensionColumns, model]
  );

  const metricPreset = model.modelData.config.metricPreset;
  const setMetricPreset = model.setMetricPreset;

  return (
    <ChartContextProvider
      id={id}
      adsAccountIds={adsAccountIds}
      selectedChartType={selectedVisualization}
      disableScales={disableScales}
      disableUI={disableUI}
      isWidget={isWidget}
      isStatic={isStatic}
      size={size}
      currency={data?.[0]?.currency}
      period={period}
      timeRangeType={timeRangeType}
      comparePeriod={comparePeriod}
      compareTo={compareTo}
      chartViewportRef={chartViewportRef}
      chartContainerRef={chartViewportRef}
      layoutMode={layoutMode}
      focusedExternally={focusedExternally}
      breakdowns={loadedBreakdowns}
    >
      <ChartLayout
        id={id}
        width={width}
        height={height}
        style={
          data?.length
            ? {
                height: height === 0 ? 0 : disableScales || isWidget ? height : 'auto',
                minHeight: height
              }
            : undefined
        }
        setChartType={model.setChartType}
        selectedChartType={ChartType.GALLERY}
        isLoading={Boolean(isLoading)}
        isProcessing={isProcessing}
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
        settingsModel={settingsModel}
        settingsComponent={GalleryChartSettings}
        chartOptions={
          reportType === ContentItemType.CATEGORIZATION_REPORT ? (
            <MetricsPresets
              columns={metricColumns}
              setColumns={handleMetricsChanged}
              metricPreset={metricPreset}
              setMetricPreset={setMetricPreset}
              loading={isLoading}
              options={measurementOptions ?? []}
              disabled={disabled}
              adsAccountIds={adsAccountIds ?? []}
            />
          ) : (
            <MeasurementsSelect
              selectedColumns={selectedColumns}
              setSelectedColumns={setSelectedColumns}
              options={measurementOptions}
              disabled={publicMode}
              modelFieldsMap={modelFieldsMap}
            />
          )
        }
        model={model}
      >
        <GalleryLayout
          className={classNames(
            'chart-content',
            size === 'xs' &&
              xKeys?.some((xKey) =>
                [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME, Breakdown.PLATFORM].includes(
                  xKey
                )
              ) &&
              '!flex items-center justify-center h-full pb-3'
          )}
          data-testid='chart-gallery-chart'
          disableScales={disableScales}
          itemsPerRow={itemsPerRow}
        >
          {data?.map((item, i) =>
            item[xKeys?.[0]] ? (
              <GallerySnippet
                key={`${buildDataAxisKey(item, xKeys)}_${i}`}
                item={item}
                xKeys={xKeys}
                parentHeight={height}
                size={size}
                focused={focusedSeriesAxisKey === buildDataAxisKey(item, xKeys)}
                selectedColumns={selectedColumns}
                adsAccounts={model.adsAccounts}
                adsAccountIds={adsAccountIds}
                includeThumbnail={includeThumbnail}
                showPlaceholder={showPlaceholder}
                colorScale={columnColorScale}
                currency={data?.[0]?.currency}
                focusedExternally={focusedExternally}
                adsAccountIds={adsAccountIds}
                modelFieldsMap={modelFieldsMap}
                openMedia={
                  xKeys?.every((key) =>
                    [
                      Breakdown.AD_ACCOUNT_ID,
                      Breakdown.AD_ACCOUNT_NAME,
                      Breakdown.PLATFORM
                    ].includes(key)
                  )
                    ? openData
                    : openMedia
                }
                openData={openData}
                galleryCardsOrientation={galleryCardsOrientation}
                onExclude={onExclude}
                setFocusedAxisKey={setFocusedAxisKey}
              />
            ) : null
          )}
        </GalleryLayout>

        <GalleryPagination model={model} isPublic={Boolean(publicMode)} type={reportType} />
      </ChartLayout>
    </ChartContextProvider>
  );
};

export const GalleryGrid = (props) => {
  const { disableScales, itemsPerRow, ...rest } = props;

  return (
    <div
      {...rest}
      className={classNames(
        rest.className,
        'max-w-full grid',
        disableScales ? 'max-h-full overflow-hidden gap-1' : 'gap-4 py-4 max-sm:!grid-cols-1'
      )}
      style={{
        gridTemplateColumns: `repeat(${itemsPerRow}, minmax(0, 1fr))`
      }}
    >
      {props.children}
    </div>
  );
};

const GallerySlider = (props) => {
  const { disableScales: _, itemsPerRow: __, ...rest } = props;

  return (
    <div {...rest} className={classNames(rest.className, 'max-w-full h-full')}>
      <div className='h-full max-w-full overflow-auto snap-x scrollbar scroll-px-4 flex gap-2 md:gap-4 [&>div]:shrink-0 [&>div]:snap-always [&>div]:snap-start '>
        {props.children}
      </div>
    </div>
  );
};
