'use client';
import React, { useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { useGetModelFields } from '#/src/api/datamodel';
import { ChartType, useAdBreakdownModel } from '../../hooks/AdBreakdownModel';
import AdBreakdownSidebar from '../AdBreakdownSidebar';
import BarChart from '../visualizations/BarChart/BarChart';
import LineChart from '../visualizations/LineChart/LineChart';
import { AdBreakdownTable } from '../visualizations/AdBreakdownTable/AdBreakdownTable';
import { ReportFilters } from '#/src/components/Report/ReportFilters';
import { useVisualizationData } from '#/src/components/Report/useVisualizationData';

interface ReportContent {
  id: string;
  block: any;
  updateFunction?: (data: any) => void;
  workspaceId: string;
  disabled?: boolean;
}

const NOOP = () => null;

export function ReportContent(props: ReportContent) {
  const updateFunction = props.updateFunction || NOOP;

  const model = useAdBreakdownModel(props.block, updateFunction);
  const modelValue = model.modelData;
  const { data: modelFields } = useGetModelFields(modelValue.adsAccountId);

  const [modalData, setModalData] = useState<any | null>(null);
  const selectedChartType = modelValue.selectedChartType || 'BAR';
  const isCompleted = modelValue.adsAccountId && modelValue.breakdown;

  const {
    data: tableData,
    isLoading,
    visualizedItems,
    setVisualizedItems
  } = useVisualizationData({ model });

  return (
    <div>
      {modalData && (
        <AdBreakdownSidebar
          modelValue={modelValue}
          data={modalData}
          closeModal={() => setModalData(null)}
        />
      )}

      <div className='mt-10 flex items-start p-2m gap-6'>
        <ReportFilters modelValue={modelValue} model={model} disabled={props.disabled} />
      </div>

      <ParentSize>
        {(parent) => (
          <>
            {isCompleted && selectedChartType === ChartType.BAR && (
              <BarChart
                model={model}
                modelFields={modelFields || []}
                itemsSelected={visualizedItems}
                width={parent.width}
                height={450}
                openData={setModalData}
              />
            )}
            {isCompleted && selectedChartType === ChartType.LINE && (
              <LineChart
                itemsSelected={visualizedItems}
                model={model}
                width={parent.width}
                height={450}
                openData={setModalData}
              />
            )}

            <div className='mt-6'>
              {isCompleted && (
                <AdBreakdownTable
                  data={tableData}
                  loading={isLoading}
                  itemsSelected={visualizedItems}
                  onItemsSelectionChanged={setVisualizedItems}
                  model={model}
                  modelFields={modelFields || []}
                  openData={setModalData}
                  width={parent.width}
                />
              )}
            </div>
          </>
        )}
      </ParentSize>
    </div>
  );
}
