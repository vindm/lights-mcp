'use client';
import React, { ReactNode, useCallback, useMemo, useState } from 'react';
import { useGetModelFields } from '#/src/api/datamodel';
import Sidebar from './Sidebar';
import { ChartBarIcon, PhotoIcon } from '@heroicons/react/20/solid';
import { AdBreakdownModelValue } from '../hooks/AdBreakdownModel';
import BarChart from './visualizations/BarChart';
import { ParentSize } from '@visx/responsive';
import { AdBreakdownTable } from './visualizations/AdBreakdownTable';
import deepClone from 'deep-clone';
import LineChart from './visualizations/LineChart';
import { useAdDetailedBreakdownModel } from '../hooks/useAdDetailedBreakdownModel';
import { VideoPlayerModal } from './VideoPlayerModal';
import { useVisualizationData } from '#/src/components/Report/useVisualizationData';

const tabsItems = [
  { name: 'Ad Breakdown', key: 'breakdown', icon: ChartBarIcon },
  { name: 'Assets', key: 'assets', icon: PhotoIcon }
];

interface AdBreakdownSidbarProps {
  data: any;
  closeModal: () => void;
  modelName: string;
  modelValue: AdBreakdownModelValue;
  breakdown: string;
}

export default function AdBreakdownSidebar(props: AdBreakdownSidbarProps): ReactNode {
  const data = props.data;
  const breakdown = props.modelValue.breakdown;

  const input = useMemo(() => {
    return deepClone({
      ...props.modelValue,
      breakdown: 'adId',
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
        TABLE: ['adName', 'adsetName', 'campaignName']
      }
    });
  }, [data]);

  const model = useAdDetailedBreakdownModel(input, () => undefined);

  return (
    <Sidebar open={!!data} handleClose={props.closeModal} title={data && data[breakdown]}>
      <RenderBreakdown model={model} />
    </Sidebar>
  );
}

function RenderBreakdown(props) {
  const model = props.model;
  const modelData = props.model.modelData;
  const selectedChartType = modelData.selectedChartType || 'BAR';
  const { data: modelFields } = useGetModelFields(modelData.adsAccountId);
  const [selectedAdId, setSelectedAdId] = useState();
  const openData = useCallback((item) => setSelectedAdId(item.adId), []);

  const {
    data: tableData,
    isLoading,
    visualizedItems,
    setVisualizedItems
  } = useVisualizationData({ model });

  return (
    <div>
      {selectedAdId && (
        <VideoPlayerModal adId={selectedAdId} onClose={() => setSelectedAdId(undefined)} />
      )}
      <ParentSize>
        {(parent) => (
          <div>
            {selectedChartType == 'BAR' && (
              <BarChart
                openData={openData}
                model={model}
                modelFields={modelFields || []}
                itemsSelected={visualizedItems}
                width={parent.width}
                height={450}
              />
            )}
            {selectedChartType == 'LINE' && (
              <LineChart model={model} width={parent.width} height={450} openData={openData} />
            )}
            <div className='mt-4'>
              <AdBreakdownTable
                data={tableData}
                loading={isLoading}
                itemsSelected={visualizedItems}
                onItemsSelectionChanged={setVisualizedItems}
                model={model}
                modelFields={modelFields || []}
                openData={openData}
                width={parent.width}
              />
            </div>
          </div>
        )}
      </ParentSize>
    </div>
  );
}
