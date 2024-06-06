import React, { useMemo } from 'react';
import { useWhyDidYouUpdate } from '#/packages/ui';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { BarChart } from '#/src/components/visualizations/BarChart/BarChart';
import { BarChartStacked } from '#/src/components/visualizations/BarChart/BarChartStacked';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { GalleryChart } from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { LineChart } from '#/src/components/visualizations/LineChart/LineChart';
import { LineChartStacked } from '#/src/components/visualizations/LineChart/LineChartStacked';
import { useTableData } from '#/src/components/visualizations/useTableData';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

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
}> = React.memo((props) => {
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

  console.log('render report viz');
  useWhyDidYouUpdate('report-viz', props);

  const modelValue = model.modelData;
  const { modelFields, modelFieldsMap } = useModelFields(modelValue.config?.adsAccountId);
  const measurementOptions = useMemo(() => getMeasurementOptions(modelFields), [modelFields]);

  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled
  });

  const isEmpty = !data?.result?.length;

  return (
    <div>
      {!isReportLoading && (
        <AdBreakdownVisualization
          id={id}
          model={model}
          modelFieldsMap={modelFieldsMap}
          measurementOptions={measurementOptions}
          data={data}
          isDataEmpty={isEmpty}
          isDataError={isError}
          isDataLoading={isLoading}
          width={width}
          height={height}
          disabled={disabled}
          countAdId={model.modelData.config.selectedRows?.length || countAdId}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      )}

      <div className='mt-6 -mr-4 lg:-mr-10 overflow-hidden'>
        <AdBreakdownTable
          id={id}
          model={model}
          modelFieldsMap={modelFieldsMap}
          measurementOptions={measurementOptions}
          data={data}
          isError={isError}
          isLoading={isLoading}
          selectedRowsLimit={selectedRowsLimit}
          selectedColumnsLimit={selectedColumnsLimit}
          width={width}
          disabled={disabled}
          countAdId={countAdId}
          openData={openData || openMedia}
          openMedia={openMedia}
        />
      </div>
    </div>
  );
});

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
