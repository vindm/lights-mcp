import React, { forwardRef, useCallback, useEffect, useMemo, useState } from 'react';
import { PLATFORM_DECL } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAdBreakdownResultInfiniteScroll } from '#/packages/answer/queries/useAdBreakdownResultInfiniteScroll';
import { getAdBreakdownResultQueryKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryKeyByPublicKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKeyByPublicKey';
import { useReportContext } from '#/packages/content-item/components/ReportContextProvider';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { compileRequestParams } from '#/packages/model/hooks/AdBreakdownModel/utils/compileRequestParams';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsFilter
} from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import {
  MenuKey,
  Select,
  SelectProps,
  Spinner,
  TextInput,
  TextInputProps,
  objectHash,
  useDebouncedAsync
} from '#/packages/ui';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '../enums';

export type StringValueControlProps = TextInputProps;

export const StringValueControl: React.FC<StringValueControlProps> = forwardRef((props, ref) => {
  return <TextInput role='textbox' size={'xs'} placeholder={'Enter value'} ref={ref} {...props} />;
});

export const AutoCompleteStringValueControl: React.FC<
  Omit<SelectProps, 'options'> & {
    propertyName: AdBreakdownSpecsColumn['propertyName'];
    publicMode?: boolean;
    reportId?: AdBreakdownModel['id'];
    adsAccountIds?: AdsAccount['id'][];
    operator: AdBreakdownSpecsFilter['operator'];
    onOpenChange?: (isOpen: boolean) => void;
    forceCrossPlatform?: boolean;
  }
> = forwardRef((props, ref) => {
  const {
    propertyName,
    publicMode,
    reportId,
    onOpenChange: initialOnOpenChange,
    operator,
    value,
    onChange,
    adsAccountIds,
    ...rest
  } = props;

  const [filterAsync, setFilterAsync] = useState<AdBreakdownSpecsFilter>();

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

  const { candidateForSave: modelData } = useReportContext();
  const requestData = compileRequestParams({
    columns: [createBaseColumn(propertyName) as AdBreakdownSpecsColumn].filter(Boolean),
    config: {
      adsAccountIds,
      dynamicFilters: filterAsync ? [filterAsync] : [],
      sort: [
        {
          propertyName,
          direction: 'ASC'
        }
      ],
      ...(modelData
        ? {
            period: modelData?.config?.period || null,
            timeRangeType: modelData?.config?.timeRangeType,
            customLast: modelData?.config?.customLast,
            customSince: modelData?.config?.customSince
          }
        : {
            period: null,
            timeRangeType: TIME_RANGE_TYPE.LAST_90_DAYS
          })
    },
    pagination: {
      pageNumber: 0,
      pageSize: 100
    },
    forceCrossPlatform: props.forceCrossPlatform
  });

  const queryKey = useMemo(() => {
    const configHash = String(objectHash(requestData?.config.filters));

    return reportId
      ? publicMode
        ? getAdBreakdownResultQueryKeyByPublicKey(reportId, requestData, configHash)
        : getAdBreakdownResultQueryKey(reportId, requestData, configHash)
      : // Only applies to calls that are called without reportId, usually happening
        // inside custom breakdown form
        getAdBreakdownResultQueryKey('ANSWER', requestData, configHash);
  }, [reportId, publicMode, requestData]);

  const { data, isLoading, isFetching, fetchNextPage } = useAdBreakdownResultInfiniteScroll({
    queryKey,
    requestData,
    isPublic: publicMode
  });

  const isMultiple = operator === STRING_COMPARISON.IN || operator === STRING_COMPARISON.NOT_IN;
  const adsAccounts = useWorkspaceAdsAccount(adsAccountIds);

  const options = useMemo(() => {
    return (
      data?.pages
        .map((group) =>
          group.queryResult.result.map((item) => {
            let icon;
            let title;

            if (propertyName === Breakdown.AD_ACCOUNT_ID) {
              icon =
                PLATFORM_DECL[
                  adsAccounts?.find((acc) => acc.adsAccountId === item[propertyName])?.type
                ]?.element;
            } else if (propertyName === Breakdown.PLATFORM) {
              icon = PLATFORM_DECL[item[propertyName]]?.element;
              title = PLATFORM_DECL[item[propertyName]]?.name;
            }

            return {
              label: normalizeBreakdownTitle({
                keys: [propertyName],
                data: item,
                adsAccounts,
                title
              }),
              icon,
              value: item[propertyName],
              tooltip: item[propertyName]
            };
          })
        )
        .flat() || []
    );
  }, [data, propertyName, adsAccounts]);

  const [intermediateValue, setIntermediateValue] = useState<MenuKey | MenuKey[] | undefined>(
    value
  );

  useEffect(() => {
    setIntermediateValue(value);
  }, [value]);

  const applyFn = useCallback(() => {
    if (intermediateValue) {
      onChange?.(intermediateValue);
    }
  }, [onChange, intermediateValue]);

  const onOpenChange = useCallback(
    (open: boolean) => {
      initialOnOpenChange?.(open);
      setIntermediateValue(value);
    },
    [initialOnOpenChange, value]
  );

  return (
    <Select
      buttonProps={{
        flex: true,
        className: 'w-full',
        truncate: true,
        ['data-testid']: 'select-filter-value-dropdown'
      }}
      buttonClassName={'truncate'}
      containerClassName={'w-auto flex flex-1 basis-1/6 truncate'}
      color={'white'}
      weight={'outline'}
      dropdownMenuClassName='max-w-[400px]'
      multiple={isMultiple}
      withSearch
      applyFn={applyFn}
      searchPlaceholder={`Search value`}
      options={options}
      placeholder={'Select value'}
      onOpenChange={(open) => {
        onOpenChange?.(open);
      }}
      onChange={!isMultiple ? setIntermediateValue : undefined}
      onSelectionChange={(value) => {
        setIntermediateValue?.([...value]);
      }}
      value={
        intermediateValue?.length === 1 && intermediateValue?.[0] === ''
          ? undefined
          : intermediateValue
      }
      onFilterChange={debounceFilterOnChange}
      emptyList={isLoading ? '' : 'No results found'}
      loadMore={fetchNextPage}
      optionsFooter={
        isFetching ? (
          <div className='pb-2 pt-1 w-full'>
            <Spinner />
          </div>
        ) : undefined
      }
      ref={ref}
      {...rest}
    />
  );
});
