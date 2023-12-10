'use client';
import React, { useCallback, useMemo, useState } from 'react';
import { getMeasurementOptions, useGetModelFields } from '#/src/api/datamodel';
import Sidebar from './Sidebar';
import { AdBreakdownModel, AdBreakdownModelValue, ChartType } from '../hooks/AdBreakdownModel';
import BarChart from './visualizations/BarChart/BarChart';
import { ParentSize } from '@visx/responsive';
import { AdBreakdownTable } from './visualizations/AdBreakdownTable/AdBreakdownTable';
import deepClone from 'deep-clone';
import LineChart from './visualizations/LineChart/LineChart';
import { useAdDetailedBreakdownModel } from '../hooks/useAdDetailedBreakdownModel';
import { VideoPlayerModal } from './VideoPlayerModal';
import { useVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationMeasurements } from '#/src/components/visualizations/useVisualizationMeasurements';
import GalleryChart from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { Breakdown } from '#/src/types/Breakdown';

interface AdBreakdownSidbarProps {
  data: any;
  disabled?: boolean;
  closeModal: () => void;
  modelValue: AdBreakdownModelValue;
}

export default function AdBreakdownSidebar(props: AdBreakdownSidbarProps) {
  const data = props.data;
  const breakdown = props.modelValue.breakdown;

  const input = useMemo(() => {
    return deepClone({
      ...props.modelValue,
      breakdown: Breakdown.AD_ID,
      filters: [
        {
          operator: 'AND',
          conditions: [
            {
              fieldName: breakdown,
              operator: 'EQUALS',
              value: data[breakdown]
            }
          ]
        }
      ],
      vizAttributes: {
        TABLE: ['adName', 'adsetName', 'campaignName', 'facebookPageName']
      }
    });
  }, [data]);

  const model = useAdDetailedBreakdownModel(input, () => undefined);

  return (
    <Sidebar open={!!data} handleClose={props.closeModal} title={data && data[breakdown]}>
      <RenderBreakdown model={model} disabled={props.disabled} />
    </Sidebar>
  );
}

function RenderBreakdown(props: { model: AdBreakdownModel; disabled?: boolean }) {
  const { model, disabled } = props;
  const modelData = model.modelData;
  const selectedChartType = modelData.selectedChartType || ChartType.BAR;
  const { data: modelFields } = useGetModelFields(modelData.adsAccountId);
  const [selectedAdId, setSelectedAdId] = useState();
  const openData = useCallback((item) => setSelectedAdId(item.adId), []);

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
      {selectedAdId && modelData.adsAccountId && (
        <VideoPlayerModal
          adId={selectedAdId}
          accountId={modelData.adsAccountId}
          onClose={() => setSelectedAdId(undefined)}
        />
      )}
      <ParentSize>
        {(parent) => (
          <div>
            {selectedChartType === ChartType.BAR && (
              <BarChart
                model={model}
                modelFields={modelFields || []}
                measurementOptions={measurementOptions}
                visualizedItems={visualizedItems}
                visualizedItemsColorScale={visualizedItemsColorScale}
                visualizedMeasurementsColorScale={visualizedMeasurementsColorScale}
                onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
                width={parent.width}
                height={450}
                disabled={disabled}
                openData={openData}
              />
            )}
            {selectedChartType === ChartType.LINE && (
              <LineChart
                model={model}
                modelFields={modelFields || []}
                measurementOptions={measurementOptions}
                visualizedItems={visualizedItems}
                visualizedItemsColorScale={visualizedItemsColorScale}
                onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
                width={parent.width}
                height={450}
                disabled={disabled}
                openData={openData}
              />
            )}
            {selectedChartType === ChartType.GALLERY && (
              <GalleryChart
                model={model}
                modelFields={modelFields || []}
                measurementOptions={measurementOptions}
                visualizedItems={visualizedItems}
                visualizedItemsColorScale={visualizedItemsColorScale}
                visualizedMeasurementsColorScale={visualizedMeasurementsColorScale}
                onVisualizedMeasurementsChanged={handleVisualizedMetricsChanged}
                width={parent.width}
                height={450}
                disabled={disabled}
                openData={openData}
              />
            )}

            <div className='mt-6 -mr-10'>
              <AdBreakdownTable
                data={tableData}
                loading={isLoading}
                model={model}
                modelFields={modelFields || []}
                width={parent.width}
                disabled={disabled}
                openData={openData}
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
          </div>
        )}
      </ParentSize>
    </div>
  );
}
