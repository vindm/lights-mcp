import { Squares2X2Icon, TableCellsIcon } from '@heroicons/react/24/outline';
import type { Table } from '@tanstack/table-core';
import React, { UIEventHandler, forwardRef, useCallback, useContext, useMemo } from 'react';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { MetricsPresets } from '#/packages/metrics-presets/components/MetricsPresets';
import type {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { isDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import { Select, classNames } from '#/packages/ui';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { getHeaderSize } from './utils';

export const AdBreakdownTableBar = forwardRef<
  HTMLDivElement,
  {
    type: ContentItemType;
    columns: AdBreakdownSpecs['columns'];
    setColumns: AdBreakdownModel['setColumns'];
    table: Table<any>;
    width: number;
    onScroll: UIEventHandler<HTMLDivElement>;
    loading?: boolean;
    metricPreset: AdBreakdownSpecs['config']['metricPreset'];
    setMetricPreset: AdBreakdownModel['setMetricPreset'];
    disabled?: boolean;
    setChartType: AdBreakdownModel['setChartType'];
    chartType: AdBreakdownSpecs['config']['selectedVisualization'];
  }
>((props, ref) => {
  const {
    type,
    table,
    columns,
    setColumns,
    width,
    onScroll,
    loading,
    metricPreset,
    setMetricPreset,
    setChartType,
    chartType,
    disabled,
    className
  } = props;
  const headerGroups = table?.getHeaderGroups();

  const { adsAccountIds } = useContext(AdBreakdownTableContext);
  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const measurementOptions = useMemo(
    () => getMeasurementOptions(modelFields, true) || [],
    [modelFields]
  );

  const metricColumns = useMemo(
    () =>
      columns.filter((c) => !modelFieldsMap || !isDimension(modelFieldsMap?.get(c.propertyName))),
    [columns, modelFieldsMap]
  );

  const dimensionColumns = useMemo(
    () =>
      columns.filter(
        (c) =>
          !modelFieldsMap ||
          isDimension(modelFieldsMap?.get(c.propertyName)) ||
          Boolean(c.customBreakdown)
      ),
    [columns, modelFieldsMap]
  );

  const handleMetricsChanged = useCallback(
    (nextColumns: AdBreakdownSpecsColumn[]) => {
      setColumns([...dimensionColumns, ...nextColumns]);
    },
    [dimensionColumns]
  );

  const isCategorization = type === ContentItemType.CATEGORIZATION_REPORT;

  return (
    <div
      ref={ref}
      onScroll={onScroll}
      className={classNames(
        'overflow-x-auto no-scrollbar pr-4 lg:pr-10',
        isCategorization && 'mb-4',
        className
      )}
      data-testid={'ad-breakdown-table-bar'}
    >
      <div
        className={classNames(
          'flex gap-1 bg-dark-50 border border-b-0 border-l-0 border-dark-100 rounded-t items-center justify-center',
          isCategorization && 'border-b-1 rounded-b'
        )}
        style={{
          width: isCategorization
            ? '100%'
            : headerGroups?.reduce(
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
        <div
          className={classNames(
            'sticky left-0 z-20 p-2 border-l rounded-t gap-x-2 flex items-center',
            isCategorization && 'rounded-b'
          )}
        >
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

        <div className='ml-auto mr-2'>
          {isCategorization ? (
            <Select
              color={'white'}
              weight={'outline'}
              withChevron
              options={[
                {
                  id: ChartType.TABLE,
                  label: 'Table',
                  value: ChartType.TABLE,
                  icon: TableCellsIcon
                },
                {
                  id: ChartType.GALLERY,
                  label: 'Gallery',
                  value: ChartType.GALLERY,
                  icon: Squares2X2Icon
                }
              ]}
              onChange={(value) => setChartType(value as ChartType)}
              value={chartType}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
});
