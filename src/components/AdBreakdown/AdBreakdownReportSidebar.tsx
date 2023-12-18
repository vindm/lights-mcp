'use client';
import React, { useMemo } from 'react';
import deepClone from 'deep-clone';
import { Breakdown } from '#/src/types/Breakdown';
import { AdBreakdownModelValue } from '../../hooks/AdBreakdownModel';
import { useAdDetailedBreakdownModel } from '../../hooks/useAdDetailedBreakdownModel';
import Sidebar from '#/src/components/Sidebar';
import { AdBreakdownReport } from '#/src/components/AdBreakdown/AdBreakdownReport';
import { AdBreakdownTitle } from '#/src/components/AdBreakdown/AdBreakdownTitle';

interface AdBreakdownSidbarProps {
  data: any;
  disabled?: boolean;
  closeModal: () => void;
  modelValue: AdBreakdownModelValue;
  maxWidth: number;
  countAdId?: number;
}

export default function AdBreakdownReportSidebar(props: AdBreakdownSidbarProps) {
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
        BAR: ['adName', 'adsetName', 'campaignName', 'facebookPageName'],
        LINE: ['adName', 'adsetName', 'campaignName', 'facebookPageName'],
        TABLE: ['adName', 'adsetName', 'campaignName', 'facebookPageName']
      }
    });
  }, [data]);

  const model = useAdDetailedBreakdownModel(input, () => undefined);

  return (
    <Sidebar
      open={!!data}
      handleClose={props.closeModal}
      title={<AdBreakdownTitle breakdown={breakdown} data={data} />}
      maxWidth={props.maxWidth}
    >
      <AdBreakdownReport model={model} disabled={props.disabled} countAdId={data.countAdId} />
    </Sidebar>
  );
}
