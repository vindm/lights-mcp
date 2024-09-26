import React, { forwardRef, useCallback, useMemo, useRef, useState } from 'react';
import {
  Select,
  SelectProps,
  Spinner,
  TextInput,
  TextInputProps,
  objectHash,
  truncateText,
  useDebouncedAsync
} from '#/packages/ui';
import httpClient from '#/src/api/backendHttpClient';
import { useAdBreakdownSpecsContext } from '#/src/context/adBreakdownSpecs';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { useAdBreakdownResultInfiniteScroll } from '#/src/hooks/useAdBreakdownResultInfiniteScroll';
import { getAdBreakdownResultQueryKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryKeyByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKeyByPublicKey';
import { getAdBreakdownResultQueryUrl } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryUrlByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrlByPublicKey';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsFilter
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '../enums';

export type StringValueControlProps = TextInputProps;

export const StringValueControl: React.FC<StringValueControlProps> = forwardRef((props, ref) => {
  return <TextInput size={'xs'} placeholder={''} ref={ref} {...props} />;
});

export const AutoCompleteStringValueControl: React.FC<
  Omit<SelectProps, 'options'> & {
    propertyName: AdBreakdownSpecsColumn['propertyName'];
    publicMode?: boolean;
    reportId: AdBreakdownModel['id'];
    operator: AdBreakdownSpecsFilter['operator'];
    onOpenChange?: (isOpen: boolean) => void;
  }
> = (props) => {
  const specs = useAdBreakdownSpecsContext();

  const { propertyName, publicMode, reportId, onOpenChange, operator, value, onChange, ...rest } =
    props;

  const [filterAsync, setFilterAsync] = useState<AdBreakdownSpecsFilter>();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const endOfDropdownRef = useRef<HTMLDivElement>(null);

  const debounceFilterOnChange = useDebouncedAsync(
    useCallback(
      async (value: string) => {
        setFilterAsync({
          operator: LOGICAL_OPERATOR.AND,
          conditions: [
            {
              propertyName,
              operator: STRING_COMPARISON.CONTAINS,
              value
            }
          ]
        });
      },
      [propertyName]
    ),
    500
  );

  const requestData = compileRequestParams({
    columns: [createBaseColumn(propertyName) as AdBreakdownSpecsColumn].filter(Boolean),
    config: {
      breakdown: specs?.config.breakdown,
      selectedVisualization: ChartType.PREVIEW,
      adsAccountId: specs?.config.adsAccountId,
      filters: filterAsync ? [filterAsync] : [],
      sort: [
        {
          propertyName,
          direction: 'ASC'
        }
      ],
      period: specs?.config.period,
      timeRangeType: specs?.config.timeRangeType
    },
    pagination: {
      pageNumber: 0,
      pageSize: 20
    }
  });

  const queryKey = useMemo(() => {
    const configHash = String(objectHash(requestData?.config.filters));

    return publicMode
      ? getAdBreakdownResultQueryKeyByPublicKey(reportId, requestData, configHash)
      : getAdBreakdownResultQueryKey(reportId, requestData, configHash);
  }, [reportId, publicMode, requestData]);

  const { data, isFetching } = useAdBreakdownResultInfiniteScroll({
    queryKey,
    queryFn: async ({ queryKey, signal, pageParam }) => {
      const payload = {
        ...queryKey[2],
        config: {
          ...queryKey[2]?.config,
          pageNumber: pageParam
        }
      };

      const res = await httpClient.post(
        queryKey[3]
          ? getAdBreakdownResultQueryUrlByPublicKey(queryKey[1])
          : getAdBreakdownResultQueryUrl(queryKey[1]),
        payload,
        { signal }
      );
      if (res?.status === 'NOT_SET') {
        throw new Error('Report is not ready');
      }
      return res;
    },
    requestData,
    isPublic: publicMode,
    enabled: Boolean(specs) && isDropdownOpen,
    targetRef: endOfDropdownRef
  });

  const isMultiple = operator === STRING_COMPARISON.IN;

  const options = useMemo(() => {
    return (
      data?.pages
        .map((group) =>
          group.result.map((item) => {
            return {
              label: item[propertyName],
              value: item[propertyName],
              tooltip: item[propertyName]
            };
          })
        )
        .flat() || []
    );
  }, [data, propertyName]);

  return (
    <Select
      buttonProps={{
        ['data-testid']: 'select-filter-value-dropdown'
      }}
      dropdownMenuClassName='max-w-[300px]'
      isLoading={isFetching}
      multiple={isMultiple}
      withSearch
      searchPlaceholder={`Search value`}
      options={options}
      placeholder={'Select value'}
      onOpenChange={(open) => {
        onOpenChange?.(open);
        setIsDropdownOpen(open);
      }}
      onChange={!isMultiple ? onChange : undefined}
      onSelectionChange={(value) => {
        onChange?.([...value]);
      }}
      value={value}
      onFilterChange={debounceFilterOnChange}
      emptyList={isFetching ? '' : 'No results found'}
      innerMenuEndRef={endOfDropdownRef}
      optionsFooter={
        isFetching ? (
          <div className='pb-4'>
            <Spinner />
          </div>
        ) : undefined
      }
      {...rest}
    />
  );
};
