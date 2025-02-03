import React from 'react';
import { AdBreakdownChart } from '#/src/components/visualizations/AdBreakdownChart';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { useTableData } from '#/src/components/visualizations/useTableData';
import { useDataWithComparison } from '#/src/components/visualizations/useVisualizationData/useDataWithComparison';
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
  isStatic?: boolean;
}

export interface AdBreakdownVisualizationProps extends Omit<ChartProps, 'disableUI'> {
  model: AdBreakdownModel;
  disableUI?: boolean;
  disabled?: boolean;
  isWidget?: boolean;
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
    disableUI,
    isStatic
  } = props;

  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled
  });
  const { data: dataWithCompare, isLoading: isComparisonLoading } = useDataWithComparison({
    model,
    isPublic: disabled,
    type: ChartType.TABLE,
    data
  });

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model });

  const isEmpty = !dataWithCompare?.result?.length && !disabled;

  const adBreakdownVisualizationComponent = (props?: Partial<AdBreakdownVisualizationProps>) => (
    <AdBreakdownChart
      id={id}
      model={model}
      data={dataWithCompare}
      width={width}
      height={height}
      isDataEmpty={isEmpty}
      isDataError={isError}
      isDataLoading={isLoading || isComparisonLoading}
      selectedColumns={selectedColumns}
      setSelectedColumns={setSelectedColumns}
      publicMode={disabled}
      countAdId={countAdId}
      openData={openData || openMedia}
      openMedia={openMedia}
      isStatic={isStatic}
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
          data={dataWithCompare}
          width={width}
          disabled={disabled}
          isError={isError}
          isLoading={isLoading || isComparisonLoading}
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
