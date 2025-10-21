import { motion } from 'framer-motion';
import React, { useCallback, useMemo } from 'react';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { MetricsPresets } from '#/packages/metrics-presets/components/MetricsPresets';
import { useVisualizationFocusedAxesState } from '#/packages/model/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import {
  type AdBreakdownModel,
  AdBreakdownSpecsColumn
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { isDimension } from '#/packages/model-field/utils';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';

import { ChartContextProvider } from '#/src/components/visualizations/Chart/ChartContextProvider';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { normalizeKey } from '#/src/components/visualizations/utils';
import { AdBreakdownTable } from './AdBreakdownTable';
import { ChartLayout } from '../Chart/ChartLayout';
import { GalleryChartSettings } from '../GalleryChart/GalleryChartSettings';
import { useSelectedColumns } from '../useSelectedColumnsState';
import { useTableData } from '../useVisualizationData/useTableData';

export const TableChart = (
  props: ChartProps & {
    model: AdBreakdownModel;
  }
) => {
  const {
    id,
    model,
    countAdId,
    width,
    height,
    publicMode,

    isDataError,
    isDataEmpty,
    isDataLoading,

    openData,
    openMedia,
    disabled = publicMode,
    disableUI,
    disableScales,
    isStatic,
    isWidget,
    chartViewportRef,
    layoutMode,
    focusedExternally,

    reportType
  } = props;

  const adsAccountIds = model?.adsAccounts?.map((acc) => acc.id);

  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const measurementOptions = useMemo(() => getMeasurementOptions(modelFields), [modelFields]);

  const { selectedVisualization, period, timeRangeType, comparePeriod, compareTo } =
    model.modelData.config;

  const size = disableScales ? 'xs' : isWidget ? 'sm' : 'md';

  const focusedAxes = useVisualizationFocusedAxesState();

  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled: publicMode,
    type: ContentItemType.CATEGORIZATION_REPORT
  });

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model, data });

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

  const currency = model.modelData.config.convertToCurrency ?? model?.adsAccounts?.[0]?.currency;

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
      currency={currency}
      period={period}
      timeRangeType={timeRangeType}
      comparePeriod={comparePeriod}
      compareTo={compareTo}
      chartViewportRef={chartViewportRef}
      chartContainerRef={chartViewportRef}
      layoutMode={layoutMode}
      focusedExternally={focusedExternally}
      breakdowns={model.modelData.config.breakdowns}
    >
      <ChartLayout
        id={id}
        width={width}
        height={height}
        style={
          data?.result?.length
            ? {
                height: height === 0 ? 0 : disableScales || isWidget ? height : 'auto',
                minHeight: height
              }
            : undefined
        }
        setChartType={model.setChartType}
        selectedChartType={ChartType.GALLERY}
        isLoading={Boolean(isLoading)}
        isProcessing={model.isProcessing}
        isError={isError}
        isEmpty={!data?.result?.length}
        isEmptyFiltered={selectedColumnsLimit === 0}
        noColumns={selectedColumns?.length === 0}
        noRows={selectedRowsLimit === 0}
        adsAccountIds={adsAccountIds}
        isDataEmpty={isDataEmpty}
        isDataError={isDataError}
        isDataLoading={isDataLoading}
        isDataSyncCompleted={data?.completed}
        dataSyncPercentage={data?.percentage}
        settingsModel={model.modelData.settings}
        settingsComponent={GalleryChartSettings}
        chartOptions={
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
        }
        model={model}
      >
        <motion.div
          className={'w-full h-full'}
          initial={false}
          exit={{
            height: 0,
            transition: { duration: 0 }
          }}
          animate={{ height: 'auto' }}
        >
          <AdBreakdownTable
            id={`${id}-${normalizeKey(getBreakdownsPropertyNames(model.modelData.config.breakdowns).join('_'))}`}
            type={reportType}
            model={model}
            data={data}
            width={width}
            disabled={disabled}
            focusedAxes={focusedAxes}
            isError={isError}
            isLoading={isLoading}
            selectedRowsLimit={selectedRowsLimit}
            selectedColumnsLimit={selectedColumnsLimit}
            selectedColumns={selectedColumns}
            setSelectedColumns={setSelectedColumns}
            countAdId={countAdId}
            openData={openData || openMedia}
            openMedia={openMedia}
          />
        </motion.div>
      </ChartLayout>
    </ChartContextProvider>
  );
};
