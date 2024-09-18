import { format } from 'date-fns';
import React, { useMemo, useState } from 'react';
import {
  Select,
  SelectOption,
  SelectProps,
  TextInput,
  TextInputProps,
  objectHash,
  useDebouncedAsync
} from '#/packages/ui';
import { getAdBreakdownResultQueryKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryKeyByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKeyByPublicKey';
import { useContentItemAnswerQuery } from '#/src/queries/useContentItemAnswerQuery';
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

  const debounceFilterOnChange = useDebouncedAsync(async (value: string) => {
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
  }, 500);

  // for search, use dynamic filters contain
  // infinite scrolling
  const requestData = useMemo<DynamicAdBreakdownSpecs | null>(() => {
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

  const { data, isLoading } = useContentItemAnswerQuery({
    enabled: Boolean(specs),
    queryKey
  });

  const isMultiple = operator === 'IN';

  const options = useMemo(() => {
    return (
      (data?.result.map((item) => ({
        label: item[propertyName],
        value: item[propertyName]
      })) as SelectOption[]) || []
    );
  }, [data?.result, propertyName]);

  return (
    <Select
      buttonProps={{
        ['data-testid']: 'select-filter-value-dropdown'
      }}
      isLoading={isLoading}
      multiple={isMultiple}
      withSearch
      searchPlaceholder={`Search value`}
      options={options}
      placeholder={'Select value'}
      onOpenChange={onOpenChange}
      onChange={!isMultiple ? onChange : undefined}
      onSelectionChange={(value) => {
        onChange?.([...value]);
      }}
      value={value}
      onFilterChange={debounceFilterOnChange}
      emptyList={isLoading ? 'Loading values...' : 'No results found'}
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
