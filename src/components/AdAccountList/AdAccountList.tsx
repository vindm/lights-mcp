import { InformationCircleIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import React, { useCallback, useDeferredValue, useMemo, useState } from 'react';
import { SearchField } from 'react-aria-components';
import { Alert, MenuKey, Pagination, Select, TextInput, matchMenuItem } from '#/packages/ui';
import { useGetAdAccountsImportStatus } from '#/src/api/workspace';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import { AdsAccount } from '#/src/types/AdsAccount';
import { AdAccountListItem } from './AdAccountListItem';

export const AdAccountListLoader = () => (
  <div className={'flex flex-col gap-y-2'}>
    <AdAccountListItem />
    <AdAccountListItem />
  </div>
);

const PAGE_SIZE = 20;

export const AdAccountList: React.FC<{ isLoading?: boolean }> = (props) => {
  const { isLoading } = props;
  const { data, isLoading: isAdAccountsLading } = useAdAccountsQuery();

  const workAdAccountImportQuery = useGetAdAccountsImportStatus();

  const withPaging = data?.length > PAGE_SIZE;

  const [page, setPage] = useState(0);
  const [filter, setFilter] = useState('');
  const [pageSize, setPageSize] = useState<number>(PAGE_SIZE);

  const defFilter = useDeferredValue(filter);

  const onFilterChange = useCallback((filter) => {
    setPage(0);
    setFilter(filter);
  }, []);

  const filteredData = useMemo(() => {
    return (data || []).filter((acc) =>
      matchMenuItem([acc.adsAccountName, acc.adsAccountId].join(' '), defFilter)
    );
  }, [data, defFilter]);

  const dataByPage = useMemo<AdsAccount[][]>(() => {
    const pages: AdsAccount[][] = [];

    if (!filteredData) {
      return pages;
    }

    for (let i = 0; i < filteredData.length; i += pageSize) {
      const chunk = filteredData.slice(i, i + pageSize);

      pages.push(chunk);
    }

    return pages;
  }, [filteredData]);

  const isAllReady = workAdAccountImportQuery.data?.every((acc) => acc.importResult?.completed);

  return isLoading || isAdAccountsLading ? (
    <AdAccountListLoader />
  ) : (
    <div className={'gap-y-4 flex flex-col justify-start'}>
      {withPaging ? (
        <SearchField className={'w-1/3 pr-2 self-start mb-.5'}>
          <TextInput
            autoComplete={'none'}
            withClose
            placeholder={'Search by name or id...'}
            size={'small'}
            color={'default'}
            icon={MagnifyingGlassIcon}
            onChange={(e) => onFilterChange(e.target.value)}
          />
        </SearchField>
      ) : null}

      <div className={'flex flex-col gap-y-2'}>
        {dataByPage[page]?.map((adAccount, index) => (
          <AdAccountListItem
            index={index}
            key={adAccount.id}
            adAccount={adAccount}
            importResult={
              workAdAccountImportQuery.data?.find((acc) => adAccount.id === acc.id)?.importResult
            }
          />
        ))}
      </div>

      {withPaging ? (
        <div className='flex items-center gap-y-4 gap-x-12 sm:gap-x-8 justify-center sm:justify-between flex-wrap-reverse mt-4'>
          <div className={'flex items-center gap-3'}>
            <Select
              value={pageSize as MenuKey}
              options={[10, 20, 50, 100].map((pageSize) => ({
                id: pageSize,
                label: `${pageSize} results`,
                value: pageSize
              }))}
              onChange={(key) => setPageSize(key as number)}
            />

            <span className='text-sm'>
              {page * pageSize + 1} - {Math.min(page * pageSize + pageSize, filteredData.length)} of{' '}
              {filteredData.length}
            </span>
          </div>

          <Pagination
            pageIndex={page}
            pageSize={pageSize}
            total={filteredData.length}
            onChange={setPage}
          />
        </div>
      ) : null}

      {isAllReady ? null : (
        <div className={'flex justify-center'}>
          <Alert symbol={InformationCircleIcon} color={'neutral'} weight={'ghost'} size={'sm'}>
            It can take up to 48 hours for the initial import of ad account data.
          </Alert>
        </div>
      )}
    </div>
  );
};
