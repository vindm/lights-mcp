import type { Table } from '@tanstack/table-core';
import React, { UIEventHandler, forwardRef, useCallback, useContext, useMemo } from 'react';
import { MetricsPresets } from '#/packages/metrics-presets/components/MetricsPresets';
import type {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn
} from '#/packages/model/types/AdBreakdownModel';
import { isDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { getHeaderSize } from './utils';

export const AdBreakdownTableBar = forwardRef<
  HTMLDivElement,
  {
    columns: AdBreakdownSpecs['columns'];
    setColumns: AdBreakdownModel['setColumns'];
    table: Table<any>;
    width: number;
    onScroll: UIEventHandler<HTMLDivElement>;
    loading?: boolean;
    metricPreset: AdBreakdownSpecs['config']['metricPreset'];
    setMetricPreset: AdBreakdownModel['setMetricPreset'];
    disabled?: boolean;
  }
>((props, ref) => {
  const {
    table,
    columns,
    setColumns,
    width,
    onScroll,
    loading,
    metricPreset,
    setMetricPreset,
    disabled
  } = props;
  const headerGroups = table.getHeaderGroups();

  const { adsAccountIds, breakdowns } = useContext(AdBreakdownTableContext);
  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const measurementOptions = useMemo(
    () => getMeasurementOptions(modelFields, breakdowns, true) || [],
    [modelFields, breakdowns]
  );

  const metricColumns = useMemo(
    () =>
      columns.filter((c) => !modelFieldsMap || !isDimension(modelFieldsMap?.get(c.propertyName))),
    [columns, modelFieldsMap]
  );

  const dimensionColumns = useMemo(
    () =>
      columns.filter((c) => !modelFieldsMap || isDimension(modelFieldsMap?.get(c.propertyName))),
    [columns, modelFieldsMap]
  );

  const handleMetricsChanged = useCallback(
    (nextColumns: AdBreakdownSpecsColumn[]) => {
      setColumns([...dimensionColumns, ...nextColumns]);
    },
    [dimensionColumns]
  );

  return (
    <div
      ref={ref}
      onScroll={onScroll}
      className={'overflow-x-auto no-scrollbar pr-4 lg:pr-10'}
      data-testid={'ad-breakdown-table-bar'}
    >
      <div
        className={'flex gap-1 bg-dark-50 border border-b-0 border-l-0 border-dark-100 rounded-t'}
        style={{
          width:
            headerGroups.reduce(
              (acc, headerGroup) =>
                acc +
                headerGroup.headers.reduce(
                  (acc, header, i) =>
                    acc +
                    (headerGroup.depth === 0 ? getHeaderSize(i, headerGroup.headers, width) : 0),
                  0
                ),
              0
            ) || '100%'
        }}
      >
        <div className={'sticky left-0 z-20 p-2 border-l rounded-t gap-x-2 flex items-center'}>
          <MetricsPresets
            columns={metricColumns}
            setColumns={handleMetricsChanged}
            metricPreset={metricPreset}
            setMetricPreset={setMetricPreset}
            loading={loading}
            options={measurementOptions}
            disabled={disabled}
            adsAccountIds={adsAccountIds}
          />
        </div>
      </div>
    </div>
  );
});
