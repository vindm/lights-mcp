'use client';
import React from 'react';
import { useVisualizationFocusedAxesState } from '#/packages/model/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import { AdBreakdownSpecsLayoutMode } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { classNames } from '#/packages/ui';
import { AdBreakdownChart } from '#/src/components/visualizations/AdBreakdownChart';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { normalizeKey } from '#/src/components/visualizations/utils';
import { NavButton } from '../NavButton';
import { AdBreakdownTable } from '../visualizations/AdBreakdownTable/AdBreakdownTable';
import { useTableData } from '../visualizations/useVisualizationData/useTableData';

export const CollectionReportBody = (props) => {
  const { model, width, height = 460, publicMode, isStatic, disabled, offset, blocked } = props;

  const finalHeight = height - offset;

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model });
  const focusedAxes = useVisualizationFocusedAxesState();

  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled: disabled || publicMode
  });

  return (
    <div
      className={classNames('relative overflow-hidden rounded-b')}
      style={{ height: finalHeight }}
    >
      {blocked && (
        <div className='absolute z-[9999]  bg-gradient-to-t from-white to-transparent from-15% bg-opacity-85 backdrop-blur-[2.5px] top-0 left-0 w-full h-full flex items-center justify-center'>
          <div className='z-[9999] flex gap-2 flex-col w-full items-center justify-center text-center px-4 py-4'>
            <NavButton
              color={'primary'}
              weight={'solid'}
              size={'xl'}
              className={'w-fit mt-1'}
              to={'/settings/upgrade'}
            >
              Upgrade now to unlock report
            </NavButton>
          </div>
          <div className='absolute z-[9998] top-0 left-0 w-full h-full bg-white/80'></div>
        </div>
      )}
      {model.modelData.layout.mode === AdBreakdownSpecsLayoutMode.TABLE ? (
        <div className='relative m-0 overflow-hidden'>
          <AdBreakdownTable
            id={`${model.id}-${normalizeKey(getBreakdownsPropertyNames(model.modelData.config.breakdowns).join('_'))}`}
            model={model}
            data={data}
            width={width}
            disabled={disabled}
            focusedAxes={focusedAxes}
            isError={isError}
            isLoading={isLoading}
            selectedRowsLimit={selectedRowsLimit}
            selectedColumnsLimit={selectedColumnsLimit}
            selectedColumns={selectedColumns}
            setSelectedColumns={setSelectedColumns}
            disableUI={true}
            isWidget={true}
          />
        </div>
      ) : (
        <AdBreakdownChart
          id={`${model.id}-${normalizeKey(getBreakdownsPropertyNames(model.modelData.config.breakdowns).join('_'))}`}
          model={model}
          width={width}
          height={finalHeight}
          disabled={disabled}
          isStatic={isStatic}
          publicMode={publicMode}
          selectedColumns={selectedColumns}
          setSelectedColumns={setSelectedColumns}
          focusedAxes={focusedAxes}
          isWidget={true}
          disableUI={true}
        />
      )}
      {model.modelData.config.selectedVisualization === ChartType.GALLERY ? (
        <div
          className={
            'absolute z-50 top-0 bottom-2 left-0 bg-gradient-to-l from-transparent to-white w-4 rounded-r'
          }
        />
      ) : null}
      {model.modelData.config.selectedVisualization === ChartType.GALLERY ? (
        <div
          className={
            'absolute z-50 top-0 bottom-2 right-0 bg-gradient-to-r from-transparent to-white w-4 rounded-r'
          }
        />
      ) : null}
    </div>
  );
};
