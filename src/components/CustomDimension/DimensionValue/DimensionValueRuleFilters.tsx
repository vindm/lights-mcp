import { PlusIcon } from '@heroicons/react/20/solid';
import React, { forwardRef, useCallback, useEffect, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Button, Dropdown, DropdownProps, classNames } from '#/packages/ui';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { AdBreakdownFilterCondition } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilterCondition';
import { useFilterConditionsLabels } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilterLabel';
import { useAdBreakdownFilters } from '#/src/components/filters/AdBreakdownFilter/useAdBreakdownFilters';
import { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { DimensionValueRuleFilterConditionLabel } from './DimensionValueRuleFiltersLabel';

export const DimensionValueRuleFilters = forwardRef<
  HTMLButtonElement,
  Omit<DropdownProps, 'children'> & {
    disabled?: boolean;
    adsAccountsIds?: AdsAccount['id'][];
    value?: AdBreakdownSpecsFilter;
    onChange: (value?: AdBreakdownSpecsFilter & { adAccountId?: AdsAccount['id'] }) => void;
  }
>((props, ref) => {
  const { adsAccountsIds, disabled, value, onChange, ...rest } = props;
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
    addCondition,
    removeCondition,
    applyChanges,
    cancelChanges
  } = useAdBreakdownFilters({
    adsAccountsIds,
    value,
    onChange: useCallback(
      async (filter) => {
        await onChange({ ...filter, adAccountIds: adsAccountsIds });
        setIsOpen(false);
      },
      [onChange, adsAccountsIds]
    )
  });

  const adsAccounts = useWorkspaceAdsAccount(adsAccountsIds) as AdsAccount[];
  const { operator, rules, colorScale } = useFilterConditionsLabels({ value, adsAccounts });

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
      width={'[32rem]'}
      placement={'bottom start'}
      withChevron={false}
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
      label={
        appliedFilters === 0 ? (
          <span className={isOpen ? 'text-black' : 'text-gray-500'}>Select filters</span>
        ) : (
          <div className={classNames('space-y-1.5 text-start leading-[14px] truncate')}>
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
              onSubOpenChange={setIsSubOpen}
              adsAccountIds={adsAccountsIds}
              removeCondition={removeCondition}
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
