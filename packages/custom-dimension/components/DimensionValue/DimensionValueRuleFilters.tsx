import { PlusIcon } from '@heroicons/react/20/solid';
import React, { forwardRef, useCallback, useEffect, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import { Breakdown } from '#/packages/model-field';
import { Button, Dropdown, DropdownProps, classNames } from '#/packages/ui';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { AdBreakdownFilterCondition } from '#/src/components/filters/filter/AdBreakdownFilterCondition';
import { useAdBreakdownFilters } from '#/src/components/filters/filter/useAdBreakdownFilters';
import { useFilterConditionsLabels } from '#/src/components/filters/filter/useFilterConditionsLabels';
import { DimensionValuePropertyControl } from './DimensionValuePropertyControl';
import { DimensionValueRuleFilterConditionLabel } from './DimensionValueRuleFiltersLabel';
import { STRING_OPERATOR_LABELS } from '../../../../src/components/filters/filter/constants';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '../../../../src/components/filters/filter/enums';

export const DimensionValueRuleFilters = forwardRef<
  HTMLButtonElement,
  Omit<DropdownProps, 'children'> & {
    adAccountIds: AdsAccount['id'][];
    disabled?: boolean;
    placeholder?: string;
    value?: AdBreakdownSpecsFilter;
    onChange: (value?: AdBreakdownSpecsFilter & { adAccountIds?: AdsAccount['id'][] }) => void;
  }
>((props, ref) => {
  const { adAccountIds, disabled, value, onChange, placeholder = 'Add filters', ...rest } = props;
  const appliedFilters = value?.conditions?.length || 0;

  const [isOpen, setIsOpen] = useState(false);
  const [isSubOpen, setIsSubOpen] = useState(false);

  const {
    isValid,
    isSubmitted,
    isSubmitting,
    isLoading,
    watch,
    control,
    setValue,
    addCondition,
    removeCondition,
    resetField,
    applyChanges,
    cancelChanges
  } = useAdBreakdownFilters({
    adsAccountsIds: adAccountIds,
    value,
    onChange: useCallback(
      async (filter) => {
        await onChange({ ...filter, adAccountIds });
        setIsOpen(false);
      },
      [onChange, adAccountIds]
    ),
    customDefaultValue: {
      operator: LOGICAL_OPERATOR.AND,
      conditions: [
        {
          propertyName: Breakdown.AD_NAME,
          operator: STRING_COMPARISON.CONTAINS,
          value: ['']
        }
      ]
    }
  });

  const adsAccounts = useWorkspaceAdsAccount(adAccountIds) as AdsAccount[];
  const { operator, rules, colorScale } = useFilterConditionsLabels({ value, adsAccounts });

  useEffect(() => {
    if (!isOpen) {
      cancelChanges();
    }
  }, [isOpen]);

  return (
    <Dropdown
      size={'sm'}
      color={'white'}
      weight={appliedFilters === 0 ? 'ghost' : 'outline'}
      width={'[32rem]'}
      placement={'bottom start'}
      withChevron={Boolean(rules?.length)}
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
      icon={
        appliedFilters === 0 ? (
          <PlusIcon
            className={'w-4 h-4 text-gray-500 group-hover/button:text-secondary-950 transition-all'}
          />
        ) : null
      }
      label={
        appliedFilters === 0 ? (
          placeholder
        ) : (
          <div className={classNames('space-y-1.5 text-start leading-[16px] truncate')}>
            {rules.map((rule, i) => (
              <div key={i} className={'flex space-x-1 truncate'}>
                <span className={'w-10 shrink-0 text-end'}>{i === 0 ? 'Where' : operator}</span>
                <DimensionValueRuleFilterConditionLabel
                  rule={rule}
                  colorScale={colorScale}
                  className={classNames('-my-0.5 truncate')}
                />
              </div>
            ))}
          </div>
        )
      }
      {...rest}
      buttonProps={{
        ...rest.buttonProps,
        noBorder: false,
        truncate: false,
        isStatic: disabled
      }}
      ref={ref}
    >
      <form
        className='flex flex-col p-4 gap-y-4'
        onSubmit={applyChanges}
        data-testid='adbreakdown-filter-form'
      >
        <div className={'flex flex-col gap-y-3'}>
          {watch('conditions').map((it, index: number) => (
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
              setValue={setValue}
              CustomPropertyControl={DimensionValuePropertyControl}
              forceCrossplatform={true}
              customOperatorOptions={
                it.propertyName === Breakdown.LANDING_PAGE
                  ? [STRING_COMPARISON.CONTAINS, STRING_COMPARISON.NOT_CONTAINS].map(
                      (operator) => ({
                        id: operator,
                        label: STRING_OPERATOR_LABELS[operator],
                        value: operator
                      })
                    )
                  : undefined
              }
            />
          ))}
        </div>

        <div className='flex justify-between items-center gap-3 content-baseline'>
          <Button size='xs' weight={'ghost'} color='neutral' onClick={addCondition} icon={PlusIcon}>
            Add condition
          </Button>
          <div className={'flex gap-x-2 items-center'}>
            <div className={'flex flex-col items-end gap-y-2'}>
              <Button color='primary' onClick={() => applyChanges()} isLoading={isSubmitting}>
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

DimensionValueRuleFilters.displayName = 'DimensionValueRuleFilters';
