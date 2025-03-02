'use client';

import { PlusIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { FunnelIcon } from '@heroicons/react/24/outline';
import React, { memo, useEffect, useMemo, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Button, Dropdown, DropdownProps, classNames } from '#/packages/ui';
import { Formula } from '#/src/components/Formula';
import type { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdBreakdownFilterForm } from './AdBreakdownFilterForm';
import { AdBreakdownFilterLabel } from './AdBreakdownFilterLabel';

export interface AdBreakdownFilterProps extends Omit<DropdownProps, 'children'> {
  disabled?: boolean;
  adsAccounts?: AdsAccount[];
  value?: AdBreakdownSpecsFilter;
  contentItemId: string;
  onChange?: (value?: AdBreakdownSpecsFilter) => void;
  currency?: string;
}

export const AdBreakdownFilter: React.FC<AdBreakdownFilterProps> = memo((props) => {
  const {
    adsAccounts,
    disabled,
    value,
    onChange,
    buttonClassName,
    contentItemId,
    currency,
    className,
    ...rest
  } = props;
  const appliedFilters = value?.conditions?.length || 0;

  const adsAccountIds = useMemo(() => adsAccounts?.map((acc) => acc.id), [adsAccounts]);

  const [isOpen, setIsOpen] = useState(false);
  const [isSubOpen, setIsSubOpen] = useState(false);

  const selectedLabel = useMemo(
    () => <AdBreakdownFilterLabel adsAccounts={adsAccounts} value={value} currency={currency} />,
    [adsAccounts, value, currency]
  );

  const withResetBtn = appliedFilters > 0 && !disabled;

  return (
    <div className={classNames('relative w-fit', className)}>
      <Dropdown
        size={'sm'}
        color={'white'}
        weight={'outline'}
        withChevron={false}
        open={isOpen}
        placement={'bottom right'}
        onOpenChange={(isOpen) => {
          // prevent closing if internal dropdown is open
          if (!isSubOpen) {
            setIsOpen(isOpen);
          }
        }}
        tip={
          appliedFilters === 0
            ? null
            : { content: <FilterTip>{selectedLabel}</FilterTip>, positionStrategy: 'fixed' }
        }
        icon={appliedFilters > 0 ? FunnelIcon : appliedFilters == 0 ? PlusIcon : undefined}
        label={
          appliedFilters === 0 ? 'Add filter' : <span className={'truncate'}>{selectedLabel}</span>
        }
        iconProps={{
          className: classNames('w-4 h-4 group-focus-within:text-primary-700', 'text-gray-400')
        }}
        isStatic={disabled}
        buttonClassName={classNames(
          rest.buttonProps?.className,
          buttonClassName,
          withResetBtn ? 'pr-[26px]' : ''
        )}
        controlled
        {...rest}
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
      {withResetBtn ? (
        <Button
          plain
          size={'sm'}
          color={'neutral'}
          weight={'inline'}
          tip={'Remove filter'}
          className={
            'absolute top-1/2 -right-1 -translate-x-1/2 -translate-y-1/2 text-gray-500 hover:text-black'
          }
          data-testid={'remove-filter-button'}
          icon={XMarkIcon}
          onClick={() => onChange()}
        />
      ) : null}
    </div>
  );
});

const FilterTip: React.FC<{ children: React.ReactNode }> = memo((props) => {
  return (
    <div className={'flex flex-col gap-y-1 max-w-full'}>
      <span className={'text-white text-sm font-medium'}>Filter by</span>
      <Formula>{props.children}</Formula>
    </div>
  );
});
