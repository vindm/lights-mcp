'use client';
import React, { useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { useGetModelFields } from '#/src/api/datamodel';
import { ChartType, useAdBreakdownModel } from '../../hooks/AdBreakdownModel';
import AdBreakdownSidebar from '../AdBreakdownSidebar';
import BarChart from '../visualizations/BarChart';
import LineChart from '../visualizations/LineChart';
import { AdBreakdownTable } from '../visualizations/AdBreakdownTable';
import { ReportViewSwitcher } from '#/src/components/Report/ReportViewSwitcher';
import { ReportFilters } from '#/src/components/Report/ReportFilters';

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
        {/*<ReportViewSwitcher value={selectedChartType} onChange={model.setChartType.bind(model)} />*/}
      </div>

      <ParentSize>
        {(parent) => (
          <>
            {isCompleted && selectedChartType === ChartType.BAR && (
              <BarChart
                model={model}
                modelFields={modelFields || []}
                width={parent.width}
                height={450}
                openData={setModalData}
              />
            )}
            {isCompleted && selectedChartType === ChartType.LINE && (
              <LineChart model={model} width={parent.width} height={450} openData={setModalData} />
            )}

            <div className='mt-6'>
              {isCompleted && (
                <AdBreakdownTable
                  width={parent.width}
                  model={model}
                  modelFields={modelFields || []}
                  openData={setModalData}
                />
              )}
            </div>
          </>
        )}
      </ParentSize>
    </div>
  );
}
