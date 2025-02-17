import type { Table } from '@tanstack/table-core';
import React, { UIEventHandler, forwardRef, useCallback, useContext, useMemo } from 'react';
import { isDimension } from '#/packages/model-field';
import { useDimensionsOptions } from '#/packages/model-field/hooks/useDimensionsOptions';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import { Skeleton } from '#/packages/ui';
// import { BreakdownSelect } from '#/src/components/filters/BreakdownSelect';
// import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { DimensionsSelect } from '#/src/components/visualizations/AdBreakdownTable/DimensionsSelect';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { MeasurementsSelect } from './MeasurementsSelect';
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
  }
>((props, ref) => {
  const { table, columns, setColumns, width, onScroll, loading } = props;
  const headerGroups = table.getHeaderGroups();

  const { id, tableId, adsAccountIds } = useContext(AdBreakdownTableContext);
  const isSecondBreakdown = tableId?.startsWith('breakdown-report');
  const adsAccounts = useModelAdsAccounts(id, adsAccountIds);
  const {
    modelFields,
    modelFieldsMap,
    isLoading: isModelFieldsLoading
  } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const measurementOptions = useMemo(() => getMeasurementOptions(modelFields) || [], [modelFields]);
  const dimensionOptions = useDimensionsOptions({
    adsAccounts
  });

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
    (nextColumns) => {
      setColumns([...dimensionColumns, ...nextColumns]);
    },
    [dimensionColumns]
  );

  const handleDimensionsChanged = useCallback(
    (nextColumns) => {
      setColumns([...nextColumns, ...metricColumns]);
    },
    [metricColumns]
  );

  return (
    <div
      ref={ref}
      onScroll={onScroll}
      className={'overflow-x-auto no-scrollbar pr-4 lg:pr-10'}
      data-testid={'ad-breakdown-table-bar'}
    >
      <div
        className='flex gap-1 bg-dark-50 border border-b-0 border-l-0 border-dark-100 rounded-t'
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
          {/*<Skeleton active={loading || isModelFieldsLoading} width={'162px'}>*/}
          {/*  <BreakdownSelect*/}
          {/*    withAdId*/}
          {/*    selectionMode={'multiple'}*/}
          {/*    value={secondaryBreakdown}*/}
          {/*    adsAccounts={adsAccounts}*/}
          {/*    onChange={setBreakdown}*/}
          {/*    buttonProps={{*/}
          {/*      'data-userflow-id': 'group-by',*/}
          {/*      'data-testid': 'select-breakdown-dropdown'*/}
          {/*    }}*/}
          {/*  />*/}
          {/*</Skeleton>*/}
          {isSecondBreakdown ? (
            <Skeleton active={loading}>
              <DimensionsSelect
                columns={dimensionColumns}
                setColumns={handleDimensionsChanged}
                options={dimensionOptions}
                adsAccounts={adsAccounts}
              />
            </Skeleton>
          ) : null}
          <Skeleton active={loading}>
            <MeasurementsSelect
              columns={metricColumns}
              setColumns={handleMetricsChanged}
              options={measurementOptions}
              label={isSecondBreakdown ? 'Add metric' : undefined}
              display={isSecondBreakdown ? 'add' : 'edit'}
            />
          </Skeleton>
        </div>
      </div>
    </div>
  );
});
