'use client';
import React, { useCallback, useMemo, useState } from 'react';
import deepClone from 'deep-clone';
import { getMeasurementOptions, useGetModelFields, useGetQueryResult } from '#/src/api/datamodel';
import { Breakdown } from '#/src/types/Breakdown';
import { AdBreakdownModel, AdBreakdownModelValue, ChartType } from '../hooks/AdBreakdownModel';
import { useAdDetailedBreakdownModel } from '../hooks/useAdDetailedBreakdownModel';
import { ParentSize } from '@visx/responsive';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import Sidebar from '#/src/components/Sidebar/Sidebar';
import { MediaModal } from '#/src/components/MediaModal';
import { useVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationMeasurements } from '#/src/components/visualizations/useVisualizationMeasurements';
import LineChart from '#/src/components/visualizations/LineChart/LineChart';
import BarChart from '#/src/components/visualizations/BarChart/BarChart';
import GalleryChart from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { Modal } from './Modal';
import Spinner from '#/src/components/Spinner';

interface AdBreakdownSidbarProps {
  data: any;
  disabled?: boolean;
  closeModal: () => void;
  modelValue: AdBreakdownModelValue;
  maxWidth: number;
}

export default function AdMediaModal(props: AdBreakdownSidbarProps) {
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
      ]
    });
  }, [data]);

  const model = useAdDetailedBreakdownModel(input, () => undefined);
  const { data: loadedData, isLoading: isDataLoading } = useGetQueryResult(model, ChartType.TABLE);

  console.log(loadedData);

  return <Modal show={true}>{isDataLoading && <Spinner />}</Modal>;
}
