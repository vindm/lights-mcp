import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { ContentItemType } from '#/packages/content-item';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { usePageMainSize } from '#/src/components/Page/PageLayout/usePageMainSize';
import { AdBreakdownTable } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTable';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { normalizeKey } from '#/src/components/visualizations/utils';

interface CategorizationReportTableProps {
  model: AdBreakdownModel;
  type: ContentItemType;
  data: AdBreakdownResult;
  isError: boolean;
  isLoading: boolean;
  selectedRowsLimit: number;
  selectedColumnsLimit: number;
}

export const CategorizationReportTable: React.FC<CategorizationReportTableProps> = ({
  model,
  type,
  data,
  isError,
  isLoading,
  selectedRowsLimit,
  selectedColumnsLimit
}) => {
  const { width } = usePageMainSize();

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model, data });
  // const [breakdownModalData, setBreakdownModalData] = useState<any | null>(null);

  return (
    <AdBreakdownTable
      id={`${model.id}-${normalizeKey(getBreakdownsPropertyNames(model.modelData.config.breakdowns).join('_'))}`}
      model={model}
      data={data}
      width={width}
      disabled={false}
      isError={isError}
      isLoading={isLoading}
      selectedRowsLimit={selectedRowsLimit}
      selectedColumnsLimit={selectedColumnsLimit}
      selectedColumns={selectedColumns}
      setSelectedColumns={setSelectedColumns}
      type={type}
      // disableUI={true}
      // openData={openData || openMedia}
      // openMedia={openMedia}
    />
  );
};
