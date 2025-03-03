'use client';
import React from 'react';
import { classNames } from '#/packages/ui';
import { AdBreakdownChart } from '#/src/components/visualizations/AdBreakdownChart';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { normalizeKey } from '#/src/components/visualizations/utils';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import { ChartType } from '#/src/types/ChartType';
import { NavButton } from '../NavButton';

export const CollectionReportBody = (props) => {
  const { model, width, height = 460, publicMode, isStatic, disabled, offset, blocked } = props;

  const finalHeight = height - offset;

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model });
  const focusedAxes = useVisualizationFocusedAxesState();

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
      <AdBreakdownChart
        id={`${model.id}-${normalizeKey(model.modelData.config.breakdowns.join('_'))}`}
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
