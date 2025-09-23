import { MenuKey, Pagination, Select } from '#/packages/ui';

interface ReportPagintationProps {
  currentPageSize: number;
  currentPageIndex: number;
  total: number;
  setPageSize: (pageSize: number) => void;
  setPageIndex: (pageIndex: number) => void;
}

export const ReportPagintation: React.FC<ReportPagintationProps> = ({
  currentPageSize,
  currentPageIndex,
  total,
  setPageSize,
  setPageIndex
}) => {
  return (
    <div className='flex items-center gap-y-4 gap-x-12 sm:gap-x-8 justify-center sm:justify-between sm:pr-12 pt-6 flex-wrap-reverse'>
      <div className={'flex items-center gap-3'}>
        <Select
          value={currentPageSize as MenuKey}
          options={[10, 20, 50, 100].map((pageSize) => ({
            id: pageSize,
            label: `${pageSize} results`,
            value: pageSize
          }))}
          onChange={(key) => setPageSize(key as number)}
        />

        <span className='text-sm'>
          {currentPageIndex * currentPageSize + 1} -{' '}
          {Math.min(currentPageIndex * currentPageSize + currentPageSize, total)} of {total}
        </span>
      </div>

      <Pagination
        pageSize={currentPageSize}
        pageIndex={currentPageIndex}
        total={total}
        onChange={setPageIndex}
      />
    </div>
  );
};
