import { useAdBreakdownQueryKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { ChartType } from '#/packages/model/types/ChartType';
import { ReportPagintation } from '#/packages/ui/src/components/Pagination/ReportPagintation';
import { usePaginationMetaQuery } from '../AdBreakdownTable/pagination/usePaginationMetaQuery';

export const GalleryPagination: React.FC<any> = ({ model, isPublic, type }) => {
  const tableQueryKey = useAdBreakdownQueryKey({
    id: model.id,
    specs: model.modelData,
    isPublic,
    selectedChart: ChartType.TABLE,
    type
  });

  const { data: paginationMeta } = usePaginationMetaQuery({
    requestData: tableQueryKey[2],
    isPublic: tableQueryKey[3],
    reportId: model.id,
    enabled: true
  });

  return (
    <ReportPagintation
      currentPageSize={model.modelData.pagination.pageSize}
      currentPageIndex={model.modelData.pagination.pageNumber}
      total={paginationMeta?.count || 0}
      setPageSize={model.setPagination}
      setPageIndex={model.setPagination}
    />
  );
};
