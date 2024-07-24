import isEqual from 'lodash.isequal';
import React, { useCallback, useMemo, useRef } from 'react';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { BarChart } from '#/src/components/visualizations/BarChart/BarChart';
import { BarChartStacked } from '#/src/components/visualizations/BarChart/BarChartStacked';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { GalleryChart } from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { LineChart } from '#/src/components/visualizations/LineChart/LineChart';
import { LineChartStacked } from '#/src/components/visualizations/LineChart/LineChartStacked';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { useTableData } from '#/src/components/visualizations/useTableData';
import { getLimitedVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { useModelFields } from '#/src/hooks/useModelFields';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

const useModelSelectedColumns = (props: { model: AdBreakdownModel }): UseSelectedColumnsState => {
  const { model } = props;
  const { modelData } = model;

  const selectedColumns = useMemo(
    () =>
      getLimitedVisualizationAxisColumns(
        modelData,
        AxisAssignment.Y,
        modelData.config.selectedVisualization
      ).map((column) => column.propertyName),
    [modelData.visualization.columns, modelData.config.selectedVisualization]
  );

  const setSelectedColumns = useCallback(
    (
      selectedColumns:
        | (AdBreakdownSpecsColumn | string)[]
        | ((columns: (AdBreakdownSpecsColumn | string)[]) => (AdBreakdownSpecsColumn | string)[])
    ) => {
      console.log('selectedColumns set', selectedColumns);
      model.setVisualizationColumns(
        typeof selectedColumns === 'function'
          ? (prev) => selectedColumns(prev.map((c) => c.propertyName))
          : selectedColumns,
        AxisAssignment.Y
      );
    },
    [model.setVisualizationColumns]
  );

  console.log('selectedColumns', selectedColumns, modelData.visualization.columns);

  return [selectedColumns, setSelectedColumns];
};

export const ReportVisualizations: React.FC<{
  id: string;
  model: AdBreakdownModel;
  loading?: boolean;
  disabled?: boolean;
  width: number;
  height: number;
  countAdId?: number;
  openData?: (data: any) => void;
  openMedia?: (data: any) => void;
}> = (props) => {
  const {
    id,
    model,
    loading: isReportLoading,
    disabled,
    width,
    height = 450,
    countAdId,
    openData,
    openMedia
  } = props;

  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled
  });

  const [selectedColumns, setSelectedColumns] = useModelSelectedColumns({ model });

  const isEmpty = !data?.result?.length;

  const defWidth = width;

  return (
    <div>
      {!isReportLoading && (
        <AdBreakdownVisualization
          id={`${id}-${model.modelData.config.breakdown}`}
          model={model}
          data={data}
          width={defWidth}
          height={height}
          isDataEmpty={isEmpty}
          isDataError={isError}
          isDataLoading={isLoading}
          isDataSyncCompleted={data?.completed}
          dataSyncPercentage={data?.percentage}
          selectedColumns={selectedColumns}
          setSelectedColumns={setSelectedColumns}
          publicMode={disabled}
          countAdId={countAdId}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      )}

      <div className='mt-6 -mr-4 lg:-mr-10 hover:relative z-40'>
        <AdBreakdownTable
          id={`${id}-${model.modelData.config.breakdown}`}
          model={model}
          data={data}
          width={defWidth}
          disabled={disabled}
          isError={isError}
          isLoading={isLoading}
          selectedRowsLimit={selectedRowsLimit}
          selectedColumnsLimit={selectedColumnsLimit}
          selectedColumns={selectedColumns}
          setSelectedColumns={setSelectedColumns}
          countAdId={countAdId}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      </div>
    </div>
  );
};

const visualizationByType: Record<ChartType, any> = {
  [ChartType.BAR]: BarChart,
  [ChartType.BAR_STACKED]: BarChartStacked,
  [ChartType.LINE]: LineChart,
  [ChartType.LINE_STACKED]: LineChartStacked,
  [ChartType.GALLERY]: GalleryChart,
  [ChartType.TABLE]: undefined
};

const AdBreakdownVisualization: React.FC<ChartProps & { model: AdBreakdownModel }> = (props) => {
  const modelValue = props.model.modelData;
  const selectedVisualization = modelValue.config?.selectedVisualization;

  const Component = visualizationByType[selectedVisualization];

  if (!Component) {
    return null;
  }

  return <Component {...props} />;
};
