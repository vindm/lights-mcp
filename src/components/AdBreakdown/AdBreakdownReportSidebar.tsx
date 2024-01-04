'use client';
import React, { useMemo } from 'react';
import deepClone from 'deep-clone';
import { Breakdown } from '#/src/types/Breakdown';
import { Sidebar } from '#/src/components/Sidebar';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { useAdDetailedBreakdownModel } from '../../hooks/useAdDetailedBreakdownModel';
import { AdBreakdownReport } from './AdBreakdownReport';
import { AdBreakdownTitle } from './AdBreakdownTitle';
import { ChartType } from '#/src/types/ChartType';

interface AdBreakdownSidbarProps {
  data: any;
  disabled?: boolean;
  closeModal: () => void;
  modelValue: AdBreakdownModelValue;
  maxWidth: number;
  countAdId?: number;
}

export default function AdBreakdownReportSidebar(props: AdBreakdownSidbarProps) {
  const { data, modelValue } = props;

  const input = useMemo(() => {
    return data && modelValue
      ? deepClone({
          ...modelValue,
          selectedChartType: ChartType.BAR,
          breakdown: Breakdown.AD_ID,
          filters: [
            {
              operator: 'AND',
              conditions: [
                {
                  fieldName: modelValue.breakdown,
                  operator: 'EQUALS',
                  value: data[modelValue.breakdown]
                }
              ]
            }
          ],
          vizAttributes: {
            BAR: ['adName', 'adsetName', 'campaignName', 'facebookPageName'],
            LINE: ['adName', 'adsetName', 'campaignName', 'facebookPageName'],
            TABLE: ['adName', 'adsetName', 'campaignName', 'facebookPageName']
          }
        })
      : null;
  }, [data, modelValue]);

  const model = useAdDetailedBreakdownModel(input, () => undefined);

  return (
    <Sidebar
      show={!!data}
      title={<AdBreakdownTitle breakdown={modelValue?.breakdown} data={data} />}
      maxWidth={props.maxWidth}
      onClose={props.closeModal}
      resizeStateStorageKey={'breakdown-sidebar-width'}
    >
      <AdBreakdownReport model={model} disabled={props.disabled} countAdId={data?.countAdId} />
    </Sidebar>
  );
}
