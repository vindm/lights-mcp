'use client';

import { PlusIcon } from '@heroicons/react/20/solid';
import { FunnelIcon } from '@heroicons/react/24/outline';
import React, { memo, useCallback, useMemo, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import { Dropdown, DropdownLabel, DropdownProps, classNames } from '#/packages/ui';
import { TooltipTitle } from '#/packages/ui/src/components/Tooltip/Tooltip';
import { STRING_COMPARISON } from '#/src/components/filters/filter/enums';
import { Formula } from '#/src/components/Formula';
import { AdBreakdownFilterForm } from './AdBreakdownFilterForm';
import { AdBreakdownFilterLabel } from './AdBreakdownFilterLabel';

export interface AdBreakdownFilterProps extends Omit<DropdownProps, 'children'> {
  disabled?: boolean;
  adsAccounts?: AdsAccount[];
  value?: AdBreakdownSpecsFilter;
  prefix?: string;
  contentItemId: string;
  onChange?: (value?: AdBreakdownSpecsFilter) => void;
  currency?: string;
}

export const AdBreakdownFilter: React.FC<AdBreakdownFilterProps> = memo((props) => {
  const {
    adsAccounts,
    disabled,
    value: initialValue,
    onChange,
    buttonClassName,
    contentItemId,
    currency,
    prefix,
    className,
    onOpenChange,
    ...rest
  } = props;

  const value = useMemo(() => {
    return (
      initialValue && {
        ...(initialValue || {}),
        conditions:
          initialValue?.conditions
            ?.map((condition) =>
              condition.operator === STRING_COMPARISON.EQUALS
                ? {
                    ...condition,
                    operator: STRING_COMPARISON.IN,
                    value: [condition.value]
                  }
                : condition.operator === STRING_COMPARISON.NOT_EQUALS
                  ? {
                      ...condition,
                      operator: STRING_COMPARISON.NOT_IN,
                      value: [condition.value]
                    }
                  : condition
            )
            .filter(Boolean) || []
      }
    );
  }, [initialValue]);

  const appliedFilters = value?.conditions?.length || 0;
  const withResetBtn = appliedFilters > 0 && !disabled;

  const adsAccountIds = useMemo(() => adsAccounts?.map((acc) => acc.id), [adsAccounts]);

  const [isOpen, setIsOpen] = useState(false);
  const [isSubOpen, setIsSubOpen] = useState(false);

  const handeOpenChange = useCallback(
    (isOpen: boolean) => {
      // prevent closing if internal dropdown is open
      if (!isSubOpen) {
        setIsOpen(isOpen);
      }
      onOpenChange?.(isOpen);
    },
    [isSubOpen, onOpenChange]
  );

  return (
    <Dropdown
      size={'sm'}
      color={'white'}
      weight={appliedFilters == 0 ? 'ghost' : 'outline'}
      withChevron={false}
      open={isOpen}
      placement={'bottom right'}
      width={'600px'}
      tip={
        appliedFilters === 0
          ? null
          : {
              content: (
                <FilterTip>
                  <AdBreakdownFilterLabel
                    adsAccounts={adsAccounts}
                    value={value}
                    currency={currency}
                    isDark
                  />
                </FilterTip>
              ),
              positionStrategy: 'fixed'
            }
      }
      icon={appliedFilters > 0 ? FunnelIcon : appliedFilters == 0 ? PlusIcon : undefined}
      label={
        appliedFilters === 0 ? (
          'Add filter'
        ) : (
          <DropdownLabel
            prefix={prefix}
            isActive={isOpen}
            label={
              <span className={'truncate'}>
                <AdBreakdownFilterLabel
                  adsAccounts={adsAccounts}
                  value={value}
                  currency={currency}
                  isDark={isOpen}
                />
              </span>
            }
          />
        )
      }
      controlled
      isStatic={disabled}
      resetProps={{ 'data-testid': 'remove-filter-button' }}
      onReset={
        withResetBtn
          ? () => {
              onChange?.(null);
            }
          : undefined
      }
      buttonClassName={classNames(rest.buttonProps?.className, buttonClassName)}
      {...rest}
      onOpenChange={handeOpenChange}
    >
      <AdBreakdownFilterForm
        value={value}
        adsAccountsIds={adsAccountIds}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        setIsSubOpen={setIsSubOpen}
        onChange={onChange}
        contentItemId={contentItemId}
      />
    </Dropdown>
  );
});

export const FilterTip: React.FC<{ children: React.ReactNode }> = memo((props) => {
  return (
    <div className={'flex flex-col gap-y-1 max-w-[240px]'}>
      <TooltipTitle>Filter by</TooltipTitle>
      <Formula>{props.children}</Formula>
    </div>
  );
});
