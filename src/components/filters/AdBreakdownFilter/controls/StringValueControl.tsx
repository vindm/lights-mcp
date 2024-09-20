import { format } from 'date-fns';
import React, { useCallback, useMemo, useRef, useState } from 'react';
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
import { useAdBreakdownResultInfiniteScroll } from '#/src/hooks/useAdBreakdownResultInfiniteScroll';
import { getAdBreakdownResultQueryKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryKeyByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKeyByPublicKey';
import { getAdBreakdownResultQueryUrl } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryUrlByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrlByPublicKey';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsFilter,
  AdBreakdownSpecsFilterCondition,
  DynamicAdBreakdownSpecs
} from '#/src/types/AdBreakdownModel';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '../enums';

export type StringValueControlProps = TextInputProps;

export const StringValueControl: React.FC<StringValueControlProps> = forwardRef((props, ref) => {
  return <TextInput size={'xs'} placeholder={''} ref={ref} {...props} />;
});

export const AutoCompleteStringValueControl: React.FC<
  Omit<SelectProps, 'options'> & {
    propertyName: string;
    publicMode?: boolean;
    reportId: string;
    specs: AdBreakdownSpecs;
    operator: string;
    onOpenChange?: (isOpen: boolean) => void;
  }
> = (props) => {
  const {
    propertyName,
    publicMode,
    reportId,
    specs,
    onOpenChange,
    operator,
    value,
    onChange,
    ...rest
  } = props;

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

  const requestData = useMemo<DynamicAdBreakdownSpecs>(() => {
    return {
      fields: [
        {
          propertyName,
          name: null,
          timeBucket: null,
          aggregationType: null
        }
      ],
      config: {
        adsAccountId: specs.config.adsAccountId,
        filters: filterAsync ? [filterAsync] : [],
        sort: [
          {
            propertyName,
            direction: 'ASC'
          }
        ],
        dateRange: specs.config.period,
        timeRangeType: specs.config.timeRangeType,
        pageNumber: 0,
        pageSize: 20,
        currentDate: format(Date.now(), 'yyyy-MM-dd')
      }
    };
  }, [specs, propertyName, filterAsync]);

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
              label: truncateText(item[propertyName], 50),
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

// Value can be returned as an array also, however, that can be implemented with
// autocomplete better.
export const parseStringValue = (value: AdBreakdownSpecsFilterCondition['value']) =>
  typeof value === 'string' && value.includes(',')
    ? value.split(',').map((item: string) => item.trim())
    : value;
