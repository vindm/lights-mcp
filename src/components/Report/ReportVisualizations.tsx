import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { ReportResizer } from '#/src/components/Report/ReportResizer';
import { useReportResizer } from '#/src/components/Report/useReportResizer';
import { AdBreakdownChart } from '#/src/components/visualizations/AdBreakdownChart';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { useTableData } from '#/src/components/visualizations/useTableData';
import { normalizeKey } from '#/src/components/visualizations/utils';
import { AdBreakdownModel, AdBreakdownSpecsLayoutMode } from '#/src/types/AdBreakdownModel';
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
  isExport?: boolean;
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
    countAdId,
    openData,
    openMedia,
    disableUI,
    isStatic,
    isExport
  } = props;

  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled
  });

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model });

  const isEmpty = !data?.result?.length && !disabled;

  const {
    ref,
    wrapRef,
    handlerRef,
    isResizing,
    layoutMode,
    chartHeight,
    opacityByHeight,
    setFullMode,
    setTableMode,
    setChartMode,
    handleHandlerPointerDown
  } = useReportResizer({
    id,
    value: model.modelData.layout || {},
    onChange: model.setLayout
  });

  const adBreakdownVisualizationComponent = (props?: Partial<AdBreakdownVisualizationProps>) => (
    <AdBreakdownChart
      id={id}
      model={model}
      data={data}
      width={width}
      height={chartHeight}
      isDataEmpty={isEmpty}
      isDataError={isError}
      isDataLoading={isLoading}
      selectedColumns={selectedColumns}
      setSelectedColumns={setSelectedColumns}
      publicMode={disabled}
      countAdId={countAdId}
      openData={openData || openMedia}
      openMedia={openMedia}
      layoutMode={layoutMode}
      isStatic={isStatic || isResizing}
      isWidget={chartHeight < 300}
      chartViewportRef={ref}
      {...props}
    />
  );

  console.log({
    chartHeight
  });

  if (disableUI) {
    return <div>{!isReportLoading && adBreakdownVisualizationComponent({ disableUI: true })}</div>;
  }

  return (
    <div
      className={classNames(
        'relative',
        layoutMode === AdBreakdownSpecsLayoutMode.CHART ? 'flex flex-col flex-1' : ''
      )}
    >
      {!isReportLoading && (
        <div
          ref={wrapRef}
          className={'flex flex-1 transition-all'}
          style={{ opacity: opacityByHeight }}
        >
          {adBreakdownVisualizationComponent()}
        </div>
      )}
      <div className='-mr-4 lg:-mr-10 hover:relative z-40' data-testid={'ad-breakdown-table'}>
        <ReportResizer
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
          isExport={isExport}
          isResizable={
            layoutMode !== AdBreakdownSpecsLayoutMode.CHART &&
            model.modelData.config.selectedVisualization !== ChartType.GALLERY
          }
          isResizing={isResizing}
          layoutMode={layoutMode}
          handlerRef={handlerRef}
          handleHandlerPointerDown={handleHandlerPointerDown}
          setFullMode={setFullMode}
          setTableMode={setTableMode}
          setChartMode={setChartMode}
          width={width}
        />
        <AnimatePresence>
          {layoutMode === AdBreakdownSpecsLayoutMode.CHART ? null : (
            <motion.div
              className={'w-full h-full'}
              initial={false}
              exit={{
                height: 0,
                transition: { duration: 0 }
              }}
              animate={{ height: 'auto' }}
            >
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
