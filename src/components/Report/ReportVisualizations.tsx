import React from 'react';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { BarChart } from '#/src/components/visualizations/BarChart/BarChart';
import { BarChartStacked } from '#/src/components/visualizations/BarChart/BarChartStacked';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { GalleryChart } from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { LineChart } from '#/src/components/visualizations/LineChart/LineChart';
import { LineChartStacked } from '#/src/components/visualizations/LineChart/LineChartStacked';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { useTableData } from '#/src/components/visualizations/useTableData';
import { normalizeKey } from '#/src/components/visualizations/utils';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
export interface ReportVisualizationsProps {
  id: string;
  model: AdBreakdownModel;
  loading?: boolean;
  disabled?: boolean;
  width: number;
  height: number;
  countAdId?: number;
  openData?: (data: any) => void;
  openMedia?: (data: any) => void;
  disableUI?: boolean;
}

export interface AdBreakdownVisualizationProps extends ChartProps {
  model: AdBreakdownModel;
  disableUI?: boolean;
}

export const ReportVisualizations: React.FC<ReportVisualizationsProps> = (props) => {
  const {
    id,
    model,
    loading: isReportLoading,
    disabled,
    width,
    height = 450,
    countAdId,
    openData,
    openMedia,
    disableUI
  } = props;

  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled
  });

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model });

  const isEmpty = !data?.result?.length;

  const adBreakdownVisualizationComponent = (props?: Partial<AdBreakdownVisualizationProps>) => (
    <AdBreakdownVisualization
      id={`${id}-${normalizeKey(model.modelData.config.breakdown)}`}
      model={model}
      data={data}
      width={width}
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
      {...props}
    />
  );

  if (disableUI) {
    return <div>{!isReportLoading && adBreakdownVisualizationComponent({ disableUI: true })}</div>;
  }

  return (
    <div>
      {!isReportLoading && adBreakdownVisualizationComponent()}

      <div className='mt-6 -mr-4 lg:-mr-10 hover:relative z-40' data-testid={'ad-breakdown-table'}>
        <AdBreakdownTable
          id={`${id}-${normalizeKey(model.modelData.config.breakdown)}`}
          model={model}
          data={data}
          width={width}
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

const AdBreakdownVisualization: React.FC<AdBreakdownVisualizationProps> = (props) => {
  const modelValue = props.model.modelData;
  const selectedVisualization = modelValue.config?.selectedVisualization;

  const Component = visualizationByType[selectedVisualization];

  if (!Component) {
    return null;
  }

  return <Component {...props} />;
};
