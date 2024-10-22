'use client';
import React from 'react';
import { classNames } from '#/packages/ui';
import { AdBreakdownChart } from '#/src/components/visualizations/AdBreakdownChart';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { normalizeKey } from '#/src/components/visualizations/utils';
import { ChartType } from '#/src/types/ChartType';

export const CollectionReportBody = (props) => {
  const { model, width, height = 460, publicMode, isStatic, disabled, offset } = props;

  const finalHeight = height - offset;

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model });

  return (
    <div
      className={classNames('relative overflow-hidden rounded-b')}
      style={{ height: finalHeight }}
    >
      <AdBreakdownChart
        id={`${model.id}-${normalizeKey(model.modelData.config.breakdown)}`}
        model={model}
        width={width}
        height={finalHeight}
        disabled={disabled}
        isStatic={isStatic}
        publicMode={publicMode}
        selectedColumns={selectedColumns}
        setSelectedColumns={setSelectedColumns}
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
