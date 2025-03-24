import { PlusIcon } from '@heroicons/react/20/solid';
import { useFlag } from '@unleash/nextjs';
import React, { memo, useCallback, useMemo } from 'react';
import { Key } from 'react-aria-components';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import {
  Button,
  Dropdown,
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps,
  IMenuItem,
  MenuKey,
  MenuSearchEmptyResult,
  MenuSelectionMode,
  classNames,
  useDropdownMenu
} from '#/packages/ui';
import { useSectionHeaders } from '#/src/components/filters/breakdown/useSectionHeaders';

export const BreakdownSelect = memo(
  (
    props: Omit<DropdownProps, 'options' | 'children' | 'value'> & {
      index?: number;
      value?: Breakdown[];
      options: IMenuItem[];
      adsAccounts?: AdsAccount[];
      selectionMode?: MenuSelectionMode;
      maxSelectedPropertiesToShow?: number;
      disabledKeys?: MenuKey[];
      withAdId?: boolean;
      exclude?: string[];
      prefix?: string;
      isEdit?: boolean;
      onEdit?: () => void;
      onReset?: () => void;
      onChange: DropdownMenuProps['onAction'];
      onAddDimension?: () => void;
      onClose?: () => void;
    }
  ) => {
    const {
      adsAccounts,
      maxSelectedPropertiesToShow = 3,
      value: allBreakdowns,
      options: initialOptions,
      index = -1,
      prefix,
      selectionMode = 'single',
      onChange,
      onAddDimension,
      isEdit,
      onEdit,
      onReset,
      ...rest
    } = props;

    const withCreate = useFlag('report.breakdown.create.builder');

    const hasValue = typeof allBreakdowns?.[index] !== 'undefined';

    const finalOptions = useMemo(
      () =>
        index === 0
          ? initialOptions
          : initialOptions.filter((opt) => allBreakdowns?.[0] !== opt.id),
      [initialOptions, allBreakdowns, index]
    );

    const {
      open,
      groups,
      filter,
      value,
      setValue,
      hiddenKeys,
      selectedKeys,
      disabledKeys,
      selectedProperties,
      onOpenChange,
      onFilterChange,
      sort
    } = useDropdownMenu({
      value: hasValue ? allBreakdowns?.[index] : allBreakdowns,
      options: finalOptions,
      withMultiple: selectionMode === 'multiple',
      onChange
    });

    const onAction = useCallback(
      (breakdown: Key | Key[] | null) => {
        Array.isArray(breakdown) && (breakdown = breakdown[0]);
        let nextValue;

        if (hasValue) {
          nextValue = Array.from(
            new Set(
              (allBreakdowns || [])
                .map((selected, idx) => (idx === index ? breakdown : selected))
                .filter(Boolean) as Breakdown[]
            )
          );
        } else {
          nextValue = allBreakdowns?.includes(breakdown)
            ? (allBreakdowns || []).filter((v) => v !== breakdown)
            : Array.from(
                new Set([...(allBreakdowns || []), breakdown].filter(Boolean) as Breakdown[])
              );
        }

        setValue?.(nextValue);
      },
      [hasValue, allBreakdowns, setValue, index]
    );

    const onEditAction = useMemo(
      () =>
        onEdit
          ? () => {
              onOpenChange(false);
              onEdit();
            }
          : undefined,
      [onOpenChange, onEdit]
    );

    const onResetAction = useMemo(
      () =>
        onReset
          ? () => {
              onOpenChange(false);
              onReset();
              onAction(null);
            }
          : undefined,
      [onOpenChange, onReset, onAction]
    );

    const { MenuSectionHeaderComponent } = useSectionHeaders({
      adsAccounts,
      onOpenChange
    });

    const placeholder = index === 0 ? 'Add breakdown' : 'Add secondary breakdown';

    return (
      <Dropdown
        size={'sm'}
        type={'menu'}
        color={'white'}
        weight={hasValue ? 'outline' : 'ghost'}
        width={'350px'}
        withChevron={hasValue}
        open={open}
        onOpenChange={onOpenChange}
        icon={hasValue ? null : PlusIcon}
        label={
          hasValue ? (
            <DropdownMenuLabel
              prefix={prefix}
              selectedProperties={selectedProperties}
              placeholder={placeholder}
              open={open}
              max={maxSelectedPropertiesToShow}
              multiple={selectionMode === 'multiple'}
            />
          ) : (
            <span>{placeholder}</span>
          )
        }
        actionsId={'dimension'}
        actionsLabel={'group'}
        editProps={{ active: isEdit }}
        onEdit={onEditAction}
        onReset={onResetAction}
        {...rest}
        iconProps={{
          ...rest.iconProps,
          className: classNames(
            rest.iconProps?.className,
            index >= 0 ? '' : 'group-hover/dropdown:text-secondary-950'
          )
        }}
        buttonProps={{
          'data-userflow-id': 'group-by-popover',
          flex: true,
          ...rest.buttonProps,
          className: classNames(
            isEdit && !open
              ? 'bg-neutral-50'
              : 'group-hover/dropdown:bg-neutral-200 group-hover/dropdown:border-neutral-200',
            isEdit && 'pointer-events-none',
            rest.buttonProps?.className
          )
        }}
        data-test-id={'select-breakdown-dropdown'}
      >
        <DropdownMenuSearchField
          autoFocus={open}
          value={filter}
          placeholder={'Search breakdowns...'}
          aria-label={'Search breakdowns'}
          onChange={(e) => onFilterChange(e?.target?.value)}
        />
        {withCreate ? (
          <div className={'mx-2 mt-3 gap-2 flex flex-grow flex-col'}>
            <Button
              className={'w-full'}
              size={'sm'}
              color={'white'}
              weight={'ghost'}
              icon={PlusIcon}
              iconProps={{ className: 'text-gray-500 group-hover/button:text-gray-600' }}
              onClick={() => {
                onAddDimension?.();
                onOpenChange(false);
              }}
            >
              Compare custom groups
            </Button>
            <hr className={'h-px mx-2 bg-gray-100'} />
          </div>
        ) : null}

        <DropdownMenu
          groups={groups}
          autoFocus={false}
          selectionMode={selectionMode}
          selectedKeys={selectedKeys}
          disabledKeys={disabledKeys}
          hiddenKeys={hiddenKeys}
          emptyList={filter ? <MenuSearchEmptyResult /> : 'No groupings found'}
          sortFn={sort}
          onAction={onAction}
          data-userflow-id={'group-by-dropdown'}
          truncate={null}
          MenuSectionHeaderComponent={MenuSectionHeaderComponent}
          dependencies={[
            groups,
            value,
            disabledKeys,
            hiddenKeys,
            filter,
            selectionMode,
            sort,
            onAction
          ]}
        />
      </Dropdown>
    );
  }
);
