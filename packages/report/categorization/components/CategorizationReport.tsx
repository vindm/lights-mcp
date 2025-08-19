import { ContentItemType } from '#/packages/content-item/types';
import {
  VisualizationFocusedSource,
  useVisualizationFocusedAxesState
} from '#/packages/model/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { usePageMainSize } from '#/src/components/Page/PageLayout/usePageMainSize';
import { AdBreakdownTableBar } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableBar';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { useTableComparison } from '#/src/components/visualizations/AdBreakdownTable/useTableComparison';
import { GalleryChart } from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { useTableData } from '#/src/components/visualizations/useVisualizationData/useTableData';
import { CategorizationReportFilters } from './CategorizationReportFilters';
import { CategorizationReportTable } from './CategorizationReportTable';
import { CategorizationReportTabs } from './CategorizationReportTabs';
import { useTabsAnswers } from '../hooks/useTabsAnswers';

interface CategorizationReportProps {
  model: AdBreakdownModel;
  loading: boolean;
}

export const CategorizationReport: React.FC<CategorizationReportProps> = ({ model, loading }) => {
  const { width } = usePageMainSize();

  const { tabsAnswers } = useTabsAnswers({ model });
  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled: false,
    type: ContentItemType.CATEGORIZATION_REPORT
  });
  const { compareMetrics, setCompareMetrics, withCompare } = useTableComparison({ model });
  const focusedAxes = useVisualizationFocusedAxesState();
  const focusedExternally = focusedAxes?.focusedAxisSource !== VisualizationFocusedSource.TABLE;
  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model, data });

  return (
    <>
      <CategorizationReportFilters model={model} loading={loading} />
      <CategorizationReportTabs model={model} tabsAnswers={tabsAnswers} />
      <AdBreakdownTableContext.Provider
        value={{
          id: model.id,
          tableId: model.id,
          isPublic: false,
          adsAccountIds: model.modelData.config.adsAccountIds,
          currency: model.adsAccounts?.[0]?.currency,
          breakdowns: model.modelData.config.breakdowns,
          withCompare,
          compareMetrics,
          setCompareMetrics,
          focusedExternally
        }}
      >
        <AdBreakdownTableBar
          type={ContentItemType.CATEGORIZATION_REPORT}
          chartType={model.modelData.config.selectedVisualization}
          setChartType={model.setChartType}
          width={width}
          columns={model.modelData.columns}
          setColumns={model.setColumns}
          loading={loading}
          setBreakdown={model.setBreakdown}
          metricPreset={model.modelData.config.metricPreset}
          setMetricPreset={model.setMetricPreset}
          disabled={false}
          className='pr-0 lg:pr-0'
        />
      </AdBreakdownTableContext.Provider>
      {model.modelData.config.selectedVisualization === ChartType.GALLERY ? (
        <GalleryChart
          model={model}
          width={width}
          height={450}
          data={data}
          disableUI
          selectedColumns={selectedColumns}
          setSelectedColumns={setSelectedColumns}
          reportType={ContentItemType.CATEGORIZATION_REPORT}
        />
      ) : (
        <CategorizationReportTable
          type={ContentItemType.CATEGORIZATION_REPORT}
          model={model}
          data={data}
          isError={isError}
          isLoading={isLoading}
          selectedRowsLimit={selectedRowsLimit}
          selectedColumnsLimit={selectedColumnsLimit}
        />
      )}
    </>
  );
};
