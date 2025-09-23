import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { useTableData } from '#/src/components/visualizations/useVisualizationData/useTableData';
import { normalizeKey } from '#/src/components/visualizations/utils';

interface CategorizationReportTableProps {
  model: AdBreakdownModel;
}

export const CategorizationReportTable: React.FC<CategorizationReportTableProps> = ({ model }) => {
  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled: false,
    type: ContentItemType.CATEGORIZATION_REPORT
  });

  return (
    <AdBreakdownTable
      id={`${model.id}-${normalizeKey(getBreakdownsPropertyNames(model.modelData.config.breakdowns).join('_'))}`}
      model={model}
      data={data}
      disabled={false}
      isError={isError}
      isLoading={isLoading}
      selectedRowsLimit={selectedRowsLimit}
      selectedColumnsLimit={selectedColumnsLimit}
      type={ContentItemType.CATEGORIZATION_REPORT}
    />
  );
};
