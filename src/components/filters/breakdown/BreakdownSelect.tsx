import { PlusIcon } from '@heroicons/react/20/solid';
import { CubeIcon } from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import React, { memo, useCallback, useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { CustomBreakdown } from '#/packages/custom-dimension/types/CustomDimension';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import {
  Button,
  Dropdown,
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuSearchField,
  DropdownProps,
  IMenuItem,
  MenuSearchEmptyResult,
  MenuSelectionMode,
  classNames,
  useDropdownMenu
} from '#/packages/ui';
import { MaximizeIcon } from '#/packages/ui/src/icons/MaximizeIcon';
import { useSectionHeaders } from '#/src/components/filters/breakdown/useSectionHeaders';

export const BreakdownSelect = memo(
  (
    props: Omit<DropdownProps, 'options' | 'children' | 'value'> & {
      index?: number;
      value?: Breakdown[];
      options: IMenuItem<Breakdown>[];
      adsAccounts?: AdsAccount[];
      selectionMode?: MenuSelectionMode;
      maxSelectedPropertiesToShow?: number;
      disabledKeys?: Breakdown[];
      withAdId?: boolean;
      exclude?: string[];
      prefix?: string;
      isEdit?: boolean;
      customBreakdown?: Partial<CustomBreakdown>;
      onEdit?: () => void;
      onReset?: () => void;
      onChange: (value: Breakdown[]) => void;
      onCreateBreakdown?: (customBreakdown: CustomBreakdown) => void;
      onClose?: () => void;
    }
  ) => {
    const {
      adsAccounts,
      maxSelectedPropertiesToShow = 3,
      value: allBreakdowns,
      options: finalOptions,
      customBreakdown,
      index = -1,
      prefix,
      selectionMode = 'single',
      onChange,
      onCreateBreakdown,
      isEdit,
      onEdit,
      onReset,
      ...rest
    } = props;

    const withCreate = useFlag('report.breakdown.create.builder') && Boolean(onCreateBreakdown);
    const analytics = useAnalytics();

    const hasValue = typeof allBreakdowns?.[index] !== 'undefined';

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
      value:
        index === 0 && customBreakdown ? [] : hasValue ? allBreakdowns?.[index] : allBreakdowns,
      options: finalOptions,
      withMultiple: selectionMode === 'multiple',
      onChange
    });

    const onAction = useCallback(
      (breakdown: Breakdown | Breakdown[] | null) => {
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
          nextValue =
            breakdown && allBreakdowns?.includes(breakdown)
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

    const placeholder =
      index === 0 && customBreakdown
        ? customBreakdown.propertyName || 'Custom breakdown'
        : 'Add breakdown';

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
        icon={hasValue ? CubeIcon : PlusIcon}
        label={
          hasValue || customBreakdown?.name ? (
            <DropdownMenuLabel
              prefix={prefix}
              selectedProperties={
                customBreakdown?.name ? [{ label: customBreakdown?.name }] : selectedProperties
              }
              placeholder={placeholder}
              open={open || isEdit}
              max={maxSelectedPropertiesToShow}
              multiple={selectionMode === 'multiple'}
            />
          ) : (
            <span>{placeholder}</span>
          )
        }
        actionsId={'dimension'}
        actionsLabel={'group'}
        editProps={
          onEditAction
            ? {
                active: isEdit,
                'data-testid': index === 0 ? 'edit-breakdown' : 'edit-secondary-breakdown'
              }
            : null
        }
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
          isActive: isEdit || open,
          'data-userflow-id': 'group-by-popover',
          flex: true,
          'data-testid':
            index === 0 ? 'select-breakdown-dropdown' : 'select-secondary-breakdown-dropdown',
          ...rest.buttonProps
          // className: classNames(isEdit && 'pointer-events-none', rest.buttonProps?.className)
        }}
        data-test-id={
          index === 0 ? 'select-breakdown-dropdown' : 'select-secondary-breakdown-dropdown'
        }
      >
        <DropdownMenuSearchField
          autoFocus={open}
          value={filter}
          placeholder={'Search breakdowns...'}
          aria-label={'Search breakdowns'}
          onChange={(e) => onFilterChange(e?.target?.value)}
        />
        {withCreate ? (
          <div className={'mx-2 mt-1 gap-2 flex flex-grow flex-col'}>
            <Button
              data-testid={'create-breakdown-button'}
              className={classNames(
                'w-full text-left text-sm text-gray-800 group-hover/button:text-black font-normal justify-between',
                customBreakdown ? 'bg-neutral-100 border-neutral-100' : ''
              )}
              size={'sm'}
              color={'white'}
              weight={'ghost'}
              isActive={Boolean(customBreakdown)}
              onClick={() => {
                onCreateBreakdown?.(
                  customBreakdown && {
                    ...customBreakdown,
                    expressions: customBreakdown.expressions || customBreakdown.customBreakdown,
                    customBreakdown: undefined
                  }
                );
                analytics.track('report.custom-breakdown.create.click');
                onOpenChange(false);
              }}
            >
              {customBreakdown?.name || 'Create custom breakdown'}
              <MaximizeIcon className={'w-4 h-4 text-gray-500 group-hover/button:text-gray-600'} />
            </Button>
            <hr className={'h-0 mx-2 border-t border-px border-gray-100'} />
          </div>
        ) : null}

        <DropdownMenu
          groups={groups}
          autoFocus={false}
          selectionMode={selectionMode}
          selectedKeys={selectedKeys}
          collapseMode={'single'}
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
