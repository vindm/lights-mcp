import { PlusIcon } from '@heroicons/react/20/solid';
import React, { forwardRef, useCallback, useEffect, useMemo, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { DimensionValuePropertyControl } from '#/packages/custom-dimension/components/DimensionValue/DimensionValuePropertyControl';
import { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import { Breakdown, ModelFieldGroupName, ModelFieldType } from '#/packages/model-field';
import { Button, Dropdown, DropdownProps, classNames } from '#/packages/ui';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { FilterTip } from '#/src/components/filters/filter/AdBreakdownFilter';
import { AdBreakdownFilterCondition } from '#/src/components/filters/filter/AdBreakdownFilterCondition';
import { AdBreakdownFilterLabel } from '#/src/components/filters/filter/AdBreakdownFilterLabel';
import { STRING_OPERATOR_LABELS } from '#/src/components/filters/filter/constants';
import {
  BASE_STRING_COMPARISON_OPERATORS_OPTIONS,
  PropertyControlProps,
  STRING_COMPARISON_OPERATORS_OPTIONS
} from '#/src/components/filters/filter/controls';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '#/src/components/filters/filter/enums';
import { useAdBreakdownFilters } from '#/src/components/filters/filter/useAdBreakdownFilters';

export const DimensionValueRuleFilters = forwardRef<
  HTMLButtonElement,
  Omit<DropdownProps, 'children'> & {
    disabled?: boolean;
    placeholder?: string;
    adsAccountsIds?: AdsAccount['id'][];
    value?: AdBreakdownSpecsFilter;
    currency?: string;
    onChange: (value?: AdBreakdownSpecsFilter & { adAccountId?: AdsAccount['id'] }) => void;
  }
>((props, ref) => {
  const {
    adAccountIds,
    disabled,
    value,
    placeholder = 'Add filters',
    currency,
    onChange,
    onReset,
    ...rest
  } = props;

  const appliedFilters = value?.conditions?.length || 0;

  const [isOpen, setIsOpen] = useState(false);
  const [isSubOpen, setIsSubOpen] = useState(false);

  const adsAccounts = useWorkspaceAdsAccount(adAccountIds) as AdsAccount[];

  const {
    isValid,
    isSubmitted,
    isSubmitting,
    isLoading,
    watch,
    control,
    addCondition,
    resetField,
    removeCondition,
    applyChanges,
    cancelChanges
  } = useAdBreakdownFilters({
    adsAccountsIds: adAccountIds,
    customDefaultValue: {
      operator: LOGICAL_OPERATOR.AND,
      conditions: [
        {
          propertyName: 'adName',
          operator: STRING_COMPARISON.CONTAINS,
          value: ['']
        }
      ]
    },
    value,
    onChange: useCallback(
      async (filter) => {
        await onChange({ ...filter, adAccountIds });
        setIsOpen(false);
      },
      [onChange, adAccountIds]
    )
  });

  const selectedLabel = useMemo(
    () => (
      <AdBreakdownFilterLabel
        adsAccounts={adsAccounts}
        value={value}
        currency={currency}
        isDark={isOpen}
      />
    ),
    [adsAccounts, value, currency, isOpen]
  );

  const tip = useMemo(
    () =>
      appliedFilters === 0
        ? {
            title: 'Rules',
            content: [
              'Define grouping rules by applying specific filters.',
              'Ads that match any of these rules will be grouped together under the specified group name.'
            ],
            positionStrategy: 'fixed',
            place: 'bottom'
          }
        : {
            content: <FilterTip>{selectedLabel}</FilterTip>,
            positionStrategy: 'fixed',
            place: 'bottom'
          },
    [selectedLabel, appliedFilters]
  );

  useEffect(() => {
    if (!isOpen) {
      cancelChanges();
    }
  }, [isOpen]);

  return (
    <Dropdown
      size={'sm'}
      color={'tertiary'}
      weight={'outline'}
      placement={'bottom start'}
      withChevron={false}
      onReset={
        appliedFilters > 0
          ? () => {
              setIsOpen(false);
              onReset?.();
            }
          : undefined
      }
      open={isOpen}
      controlled
      isLoading={isLoading}
      disabled={disabled || isLoading}
      onOpenChange={(open) => {
        // prevent closing if internal dropdown is open
        if (!isSubOpen) {
          setIsOpen(open);
        }
      }}
      wFull
      icon={appliedFilters === 0 ? PlusIcon : null}
      label={
        appliedFilters === 0 ? (
          <span className={classNames('truncate ', isOpen ? 'text-white' : '')}>{placeholder}</span>
        ) : (
          <span className={'truncate'}>{selectedLabel}</span>
        )
      }
      {...rest}
      width={'500px'}
      buttonProps={{
        ...rest.buttonProps,
        tip,
        isStatic: disabled
      }}
      iconProps={{
        ...rest.iconProps,
        className: classNames(rest.iconProps?.className, 'group-hover/button:text-secondary-950')
      }}
      ref={ref}
    >
      <form
        className='flex flex-col p-4 gap-y-4'
        onSubmit={applyChanges}
        data-testid='adbreakdown-filter-form'
      >
        <div className={'flex flex-col gap-y-3'}>
          {watch('conditions').map((it, index: number) => {
            const customOperatorOptions =
              it.propertyName === Breakdown.LANDING_PAGE
                ? [STRING_COMPARISON.CONTAINS, STRING_COMPARISON.NOT_CONTAINS].map((operator) => ({
                    id: operator,
                    label: STRING_OPERATOR_LABELS[operator],
                    value: operator
                  }))
                : it.propertyName.includes('Id')
                  ? BASE_STRING_COMPARISON_OPERATORS_OPTIONS
                  : STRING_COMPARISON_OPERATORS_OPTIONS;

            return (
              <AdBreakdownFilterCondition
                key={[it.propertyName, it.operator, index].join('')}
                index={index}
                value={it.propertyName}
                watch={watch}
                control={control}
                resetField={resetField}
                onSubOpenChange={setIsSubOpen}
                adsAccountIds={adAccountIds}
                removeCondition={removeCondition}
                propertyControlProps={propertyControlProps}
                CustomPropertyControl={DimensionValuePropertyControl}
                customOperatorOptions={customOperatorOptions}
              />
            );
          })}
        </div>
        <div className='flex justify-between items-center gap-3 content-baseline'>
          <Button size='xs' weight={'ghost'} color='neutral' onClick={addCondition} icon={PlusIcon}>
            Add condition
          </Button>
          <div className={'flex gap-x-2 items-center'}>
            <div className={'flex flex-col items-end gap-y-2'}>
              <Button
                data-testid={'submit-breakdown-filter-form'}
                color='primary'
                onClick={() => applyChanges()}
                isLoading={isSubmitting}
              >
                Apply
              </Button>
              {!isValid && isSubmitted ? (
                <div className='text-sm text-red-500'>Some fields are not filled out</div>
              ) : null}
            </div>
          </div>
        </div>
      </form>
    </Dropdown>
  );
});

const propertyControlProps: Partial<PropertyControlProps> = {
  truncate: (group) => (group.header === 'Default' ? 4 : 7),
  excludeTypes: [ModelFieldType.MEASUREMENT],
  excludeGroups: [ModelFieldGroupName.AI_DIMENSION, ModelFieldGroupName.CUSTOM_DIMENSION]
};
