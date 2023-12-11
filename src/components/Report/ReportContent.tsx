'use client';
import React, { useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { getMeasurementOptions, useGetModelFields } from '#/src/api/datamodel';
import { AdsAccount } from '#/src/types/Workspace';
import {
  AdBreakdownModelValue,
  ChartType,
  useAdBreakdownModel
} from '../../hooks/AdBreakdownModel';
import AdBreakdownSidebar from '../AdBreakdownSidebar';
import BarChart from '../visualizations/BarChart/BarChart';
import LineChart from '../visualizations/LineChart/LineChart';
import { AdBreakdownTable } from '../visualizations/AdBreakdownTable/AdBreakdownTable';
import { ReportFilters } from '#/src/components/Report/ReportFilters';
import { useVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationMeasurements } from '#/src/components/visualizations/useVisualizationMeasurements';
import GalleryChart from '#/src/components/visualizations/GalleryChart/GalleryChart';

interface ReportContent {
  block: AdBreakdownModelValue;
  updateFunction?: (data: any) => void;
  adAccounts?: AdsAccount[];
  disabled?: boolean;
}

const NOOP = () => null;

export function ReportContent(props: ReportContent) {
  const { block, disabled, adAccounts, updateFunction = NOOP } = props;

  const model = useAdBreakdownModel(block, updateFunction);
  const modelValue = model.modelData;
  const { data: modelFields } = useGetModelFields(modelValue.adsAccountId);

  const [modalData, setModalData] = useState<any | null>(null);
  const selectedChartType = modelValue.selectedChartType || ChartType.BAR;

  const measurementOptions = getMeasurementOptions(modelFields);

  const {
    data: tableData,
    isLoading,
    visualizedItems,
    visualizedItemsLimit,
    visualizedItemsColorScale,
    handleVisualizedItemsChanged,
    handleAllVisualizedItemsChanged
  } = useVisualizationData({ model, selectedChartType, defaultSelectedCount: 8 });

  const {
    visualizedMeasurements,
    visualizedMeasurementsLimit,
    visualizedMeasurementsColorScale,
    handleVisualizedMetricsChanged
  } = useVisualizationMeasurements({ model, selectedChartType });

  return (
    <div>
      <div className='mt-10 flex items-start p-2m gap-6'>
        <ReportFilters adAccounts={adAccounts} model={model} disabled={disabled} />
      </div>

      <ParentSize>
        {(parent) =>
          !parent.width ? null : (
            <>
              {modalData && (
                <AdBreakdownSidebar
                  modelValue={modelValue}
                  disabled={disabled}
                  data={modalData}
                  maxWidth={parent.width + 96}
                  closeModal={() => setModalData(null)}
                />
              )}
              {selectedChartType === ChartType.BAR && (
                <BarChart
                  model={model}
                  modelFields={modelFields || []}
                  isModelUpdating={isLoading}
                  measurementOptions={measurementOptions}
                  visualizedItems={visualizedItems}
                  visualizedItemsColorScale={visualizedItemsColorScale}
                  visualizedMeasurementsColorScale={visualizedMeasurementsColorScale}
                  onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
                  width={parent.width}
                  height={450}
                  disabled={disabled}
                  openData={setModalData}
                />
              )}
              {selectedChartType === ChartType.LINE && (
                <LineChart
                  model={model}
                  modelFields={modelFields || []}
                  isModelUpdating={isLoading}
                  measurementOptions={measurementOptions}
                  visualizedItems={visualizedItems}
                  visualizedItemsColorScale={visualizedItemsColorScale}
                  onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
                  width={parent.width}
                  height={450}
                  disabled={disabled}
                  openData={setModalData}
                />
              )}
              {selectedChartType === ChartType.GALLERY && (
                <GalleryChart
                  model={model}
                  modelFields={modelFields || []}
                  isModelUpdating={isLoading}
                  measurementOptions={measurementOptions}
                  visualizedItems={visualizedItems}
                  visualizedItemsColorScale={visualizedItemsColorScale}
                  visualizedMeasurementsColorScale={visualizedMeasurementsColorScale}
                  onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
                  width={parent.width}
                  height={450}
                  disabled={disabled}
                  openData={setModalData}
                />
              )}

              <div className='mt-6 -mr-10'>
                <AdBreakdownTable
                  data={tableData}
                  disabled={disabled}
                  loading={isLoading}
                  model={model}
                  modelFields={modelFields || []}
                  width={parent.width}
                  openData={setModalData}
                  visualizedItems={visualizedItems}
                  visualizedItemsLimit={visualizedItemsLimit}
                  visualizedItemsColorScale={visualizedItemsColorScale}
                  onVisualizedItemsChanged={handleVisualizedItemsChanged}
                  onAllVisualizedItemsChanged={handleAllVisualizedItemsChanged}
                  measurementOptions={measurementOptions || []}
                  visualizedMeasurements={visualizedMeasurements}
                  visualizedMeasurementsLimit={visualizedMeasurementsLimit}
                  visualizedMeasurementsColorScale={visualizedMeasurementsColorScale}
                  onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
                />
              </div>
            </>
          )
        }
      </ParentSize>
    </div>
  );
}
