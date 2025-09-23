import { useAdBreakdownQueryKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { DEFAULT_PAGINATION } from '#/packages/model/hooks/AdBreakdownModel/initModelSpecs';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ReportPagintation } from '#/packages/ui/src/components/Pagination/ReportPagintation';
import { usePaginationMetaQuery } from '../AdBreakdownTable/pagination/usePaginationMetaQuery';

export const GalleryPagination: React.FC<{
  model: AdBreakdownModel;
  isPublic: boolean;
  type: ContentItemType;
}> = ({ model, isPublic, type }) => {
  const tableQueryKey = useAdBreakdownQueryKey({
    id: model.id,
    specs: model.modelData,
    isPublic,
    selectedChart: ChartType.TABLE,
    type
  });

  const { data: paginationMeta } = usePaginationMetaQuery({
    requestData: tableQueryKey[2] || undefined,
    isPublic: tableQueryKey[3],
    reportId: model.id,
    enabled: true
  });

  if (model.reportType !== ContentItemType.CATEGORIZATION_REPORT) {
    return null;
  }

  return (
    <ReportPagintation
      currentPageSize={model?.modelData.pagination?.pageSize || DEFAULT_PAGINATION.pageSize}
      currentPageIndex={model?.modelData.pagination?.pageNumber || DEFAULT_PAGINATION.pageNumber}
      total={typeof paginationMeta === 'number' ? paginationMeta : paginationMeta?.count || 0}
      setPageSize={(pageSize) =>
        model.setPagination({
          pageSize: pageSize,
          pageNumber: model?.modelData.pagination?.pageNumber || DEFAULT_PAGINATION.pageNumber
        })
      }
      setPageIndex={(pageIndex) =>
        model.setPagination({
          pageSize: model?.modelData.pagination?.pageSize || DEFAULT_PAGINATION.pageSize,
          pageNumber: pageIndex
        })
      }
    />
  );
};
