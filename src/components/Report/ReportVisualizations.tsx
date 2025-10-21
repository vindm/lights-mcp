import { AnimatePresence, motion } from 'framer-motion';
import React, { memo } from 'react';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import {
  VisualizationFocusedAxesState,
  useVisualizationFocusedAxesState
} from '#/packages/model/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import {
  AdBreakdownModel,
  AdBreakdownSpecsLayoutMode
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { CategorizationReportTabs } from '#/packages/report/categorization/components/CategorizationReportTabs';
import { classNames } from '#/packages/ui';
import { ReportResizer } from '#/src/components/Report/ReportResizer';
import { useReportResizer } from '#/src/components/Report/useReportResizer';
import { AdBreakdownChart } from '#/src/components/visualizations/AdBreakdownChart';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { useTableData } from '#/src/components/visualizations/useVisualizationData/useTableData';
import { normalizeKey } from '#/src/components/visualizations/utils';
import { ReportStatus } from './ReportStatus';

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
  reportType?: ContentItemType;
}

export interface AdBreakdownVisualizationProps extends Omit<ChartProps, 'disableUI'> {
  model: AdBreakdownModel;
  disableUI?: boolean;
  disabled?: boolean;
  isWidget?: boolean;
  focusedAxes?: VisualizationFocusedAxesState;
}

export const ReportVisualizations: React.FC<ReportVisualizationsProps> = memo((props) => {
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
    isExport,
    reportType
  } = props;

  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled
  });

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model, data });

  const focusedAxes = useVisualizationFocusedAxesState();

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
      width={width}
      height={chartHeight}
      data={data}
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
      focusedAxes={focusedAxes}
      reportType={reportType}
      {...props}
    />
  );

  const isCategorization = reportType === ContentItemType.CATEGORIZATION_REPORT;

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
      <ReportStatus result={data?.result} status={data?.status} completed={data?.completed} />

      {isCategorization ? (
        <CategorizationReportTabs model={model} isPublic={Boolean(disabled)} />
      ) : null}

      {!isReportLoading && (
        <div
          ref={wrapRef}
          className={'flex flex-1 transition-all'}
          style={{ opacity: opacityByHeight }}
        >
          {adBreakdownVisualizationComponent()}
        </div>
      )}
      <div className='hover:relative z-40' data-testid={'ad-breakdown-table'}>
        {isCategorization ? null : disabled ? (
          <div className={'h-8'} />
        ) : (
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
        )}
        <div className='-mr-4 lg:-mr-10'>
          <AnimatePresence>
            {layoutMode === AdBreakdownSpecsLayoutMode.CHART || isCategorization ? null : (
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
                  id={`${id}-${normalizeKey(getBreakdownsPropertyNames(model.modelData.config.breakdowns).join('_'))}`}
                  type={reportType}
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
                  countAdId={countAdId}
                  openData={openData || openMedia}
                  openMedia={openMedia}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
});
