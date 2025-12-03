import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { DocumentDuplicateIcon, TrashIcon } from '@heroicons/react/24/outline';
import React, { useCallback } from 'react';
import { Controller, useFieldArray } from 'react-hook-form';
import { useSimpleAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { useContentItemQuery } from '#/packages/content-item/queries/useContentItemQuery';
import { DimensionValueContainer } from '#/packages/custom-dimension/components/DimensionValue/DimensionValueContainer';
import { DimensionValueRuleFilters } from '#/packages/custom-dimension/components/InlineForm/DimensionValueRuleFilters';
import { DimensionRuleSpec } from '#/packages/custom-dimension/types/CustomDimension';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import {
  Dropdown,
  DropdownMenu,
  FormField,
  Spinner,
  TextInput,
  classNames,
  pluralize
} from '#/packages/ui';
import { getExcelColumnLetter } from '#/src/utils/excelColumnLetters';

const valueErrors = {
  required: 'Please type in a value',
  unique: 'Value must be unique'
};

export function DimensionValueDefinition(props: {
  control;
  index;
  errors;
  invalidNames;
  referenceValue;
  remove;
  register;
  watch;
  currency;
  setValue;
  adAccountIds;
  contentItemId;
  onDuplicate;
}) {
  const {
    control,
    index,
    errors,
    invalidNames,
    referenceValue,
    remove,
    register,
    setValue,
    watch,
    currency,
    adAccountIds,
    contentItemId,
    onDuplicate
  } = props;

  const {
    fields,
    append,
    remove: removeRule
  } = useFieldArray({
    control,
    name: `expressions.${index}.rules`
  });

  const watchedExpression: string = watch(`expressions.${index}`);
  const watchedName: string = watch(`expressions.${index}.groupName`);
  const watchedRules: DimensionRuleSpec[] = watch(`expressions.${index}.rules`) || [];

  const handleRemoveFilter = useCallback(
    (index: number) => {
      if (watchedRules.length === 1) {
        removeRule(index);
        append({
          adAccountIds
        });
      } else {
        removeRule(index);
      }
    },
    [watchedRules?.length, adAccountIds, append, removeRule]
  );

  const { data: report } = useContentItemQuery(contentItemId);
  const modelData = report?.specs;

  const { data, isLoading } = useSimpleAdBreakdownResultQuery(
    contentItemId,
    {
      config: {
        adsAccountIds: adAccountIds,
        timeRangeType: modelData?.config?.timeRangeType || TIME_RANGE_TYPE.CUSTOM_LAST,
        customLast: modelData?.config?.customLast || { n: 3, unit: CUSTOM_LAST_UNIT.MONTH },
        customSince: modelData?.config?.customSince || null,
        period: modelData?.config?.period || null,
        filters: modelData?.config?.filters || [],
        sort: [{ propertyName: 'countAdId', direction: 'DESC' }],
        dynamicFilters: watchedExpression?.rules?.map((rule) => ({
          operator: rule.operator,
          conditions: rule.conditions
        }))
      },
      pagination: { pageNumber: 0, pageSize: 1 },
      columns: ['countAdId'].filter(Boolean).map(createBaseColumn) as AdBreakdownSpecsColumn[],
      forceCrossPlatform: true
    },
    ChartType.TABLE,
    {
      enabled: modelData && watchedExpression?.rules?.[0]?.conditions?.length > 0
    }
  );

  const count = data?.result?.[0]?.countAdId;

  return (
    <DimensionValueContainer
      id={watchedName}
      referenceValue={referenceValue}
      data-testid='dimension-value-definition'
      className={'flex flex-wrap md:flex-nowrap gap-3 items-start border-b pb-2'}
    >
      <label htmlFor={`expressions.${index}.groupName`} className={'flex items-start gap-3'}>
        <div
          className={
            'flex aspect-square w-6 h-6 my-0.5 justify-center items-center text-center leading-6 align-middle rounded-full bg-neutral-100 text-gray-600'
          }
        >
          <span className={'text-xs font-medium'}>{getExcelColumnLetter(index)}</span>
        </div>
        <FormField
          id={'groupName'}
          className={'min-w-[180px]'}
          errors={[valueErrors[errors.expressions?.[index]?.groupName?.type]]}
        >
          <TextInput
            size='xs'
            truncate
            id={`expressions.${index}.groupName`}
            placeholder={`Enter group name`}
            aria-label={`expressions.${index}.groupName`}
            invalid={Boolean(errors.expressions?.[index]?.groupName)}
            autoFocus={(referenceValue && referenceValue === watchedName) || index === 0}
            {...register(`expressions.${index}.groupName`, {
              required: true,
              validate: {
                unique: (value) => !invalidNames.includes(value?.toLowerCase().trim() || '')
              }
            })}
          />
        </FormField>
      </label>

      <span className={'text-xs sm:w-9 leading-7'}>where</span>

      <div className={'flex items-center flex-1 overflow-hidden min-w-[215px]'}>
        <FormField id={'rules'} className={'max-w-full'}>
          <div className={'flex gap-2 items-center flex-wrap'}>
            {fields.map((it, ruleIndex) => {
              return (
                <React.Fragment key={it.id}>
                  {ruleIndex > 0 && fields.length > 1 && (
                    <span className={'text-xs leading-7'}>or</span>
                  )}
                  <FormField
                    className={'max-w-full'}
                    errors={[
                      errors.expressions?.[index]?.rules?.[ruleIndex] && 'Please select group rules'
                    ]}
                  >
                    <div
                      data-testid='dimension-value-rule'
                      className={'flex group/rule relative items-center truncate max-w-full'}
                    >
                      <Controller
                        name={`expressions.${index}.rules.${ruleIndex}`}
                        control={control}
                        rules={{
                          required: true,
                          validate: (value) => {
                            if (!value?.conditions?.length) {
                              return false;
                            }
                          }
                        }}
                        render={({ field }) => {
                          return (
                            <DimensionValueRuleFilters
                              weight={!field.value?.conditions?.length ? 'ghost' : 'outline'}
                              color={'white'}
                              size={'sm'}
                              disabled={!adAccountIds?.length}
                              placeholder={'Add rule'}
                              containerClassName={
                                field.value?.conditions?.length ? 'min-w-[150px] max-w-[400px]' : ''
                              }
                              buttonProps={{
                                className: 'flex flex-1 font-medium truncate',
                                'data-testid': 'add-breakdown-value-rule'
                              }}
                              currency={currency}
                              adAccountIds={adAccountIds}
                              setValue={setValue}
                              onReset={() => {
                                handleRemoveFilter(ruleIndex);
                              }}
                              {...field}
                            />
                          );
                        }}
                      />
                    </div>
                  </FormField>
                </React.Fragment>
              );
            })}
            {watchedRules[watchedRules.length - 1]?.conditions?.length ? (
              <DimensionValueRuleFilters
                color={'white'}
                weight={'ghost'}
                size={'sm'}
                placeholder={'Add rule'}
                tip={'Please select a channel'}
                data-testid='add-extra-breakdown-value-rule'
                buttonProps={{
                  className: classNames(
                    'flex flex-1 font-medium truncate [&>div]:transition-all'
                    // 'sm:[&>div]:opacity-0 sm:[&>div]:translate-x-[-20px] sm:group-hover/dropdown:[&>div]:opacity-100 sm:group-hover/dropdown:[&>div]:translate-x-0',
                  )
                }}
                adAccountIds={adAccountIds}
                onChange={(value) => append(value)}
              />
            ) : null}
          </div>
        </FormField>
      </div>

      <div className={'flex items-center gap-4 shrink-0 ml-2'}>
        {isLoading ? (
          <Spinner size={'sm'} />
        ) : (
          <span className={'text-xs text-gray-600'}>
            {count || 0} {pluralize(count || 0, 'ad')}
          </span>
        )}
        <div className={'flex items-center'}>
          <Dropdown
            icon={EllipsisHorizontalIcon}
            color={'neutral'}
            weight={'solid'}
            size={'xs'}
            buttonClassName={classNames(
              'flex items-center justify-center overflow-hidden opacity-80 hover:!opacity-100',
              'p-1'
            )}
          >
            <DropdownMenu
              collapseMode={'single'}
              selectedKeys={[]}
              items={[
                {
                  id: 'duplicate',
                  label: 'Duplicate',
                  icon: DocumentDuplicateIcon,
                  onPress: () => {
                    onDuplicate(index);
                  }
                },
                {
                  id: 'remove',
                  label: 'Remove',
                  icon: TrashIcon,
                  onPress: () => {
                    remove(index);
                  }
                }
              ]}
              selectionMode='single'
            />
          </Dropdown>
        </div>
      </div>
    </DimensionValueContainer>
  );
}
