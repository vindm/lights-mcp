import { PlusIcon } from '@heroicons/react/20/solid';
import React, { memo, useCallback } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { UNSAVED_CUSTOM_BREAKDOWN_ID } from '#/packages/custom-dimension/hooks/useBreakdowns';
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
  MenuKey,
  MenuProps,
  MenuSearchEmptyResult,
  classNames,
  useDropdownMenu
} from '#/packages/ui';
import { ActionButtonProps } from '#/packages/ui/src/components/Dropdown/ActionButton';
import { UseMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { MaximizeIcon } from '#/packages/ui/src/icons/MaximizeIcon';
import { useComparativeReport } from './useComparativeReport';
import { useSectionHeaders } from './useSectionHeaders';

const isInBound = (arr: unknown[], i: number) => i >= 0 && i < arr.length;

const dedupe = <T,>(items: T[]) => Array.from(new Set(items));

const normalize = (value: Breakdown | Breakdown[] | null | undefined): Breakdown | null => {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
};

const getSelectedProperties = ({
  value,
  selectedBreakdown,
  selectedProperties
}: {
  shouldShowCustomBreakdown?: boolean;
  value?: string;
  selectedBreakdown?: IMenuItem<string>;
  selectedProperties?: IMenuItem<string>[];
}) => {
  const isUnsavedCustomBreakdown =
    value === UNSAVED_CUSTOM_BREAKDOWN_ID || selectedBreakdown?.shouldReplace;

  if (isUnsavedCustomBreakdown || selectedBreakdown?.shouldReplace) {
    return [{ label: 'Custom breakdown', id: UNSAVED_CUSTOM_BREAKDOWN_ID }];
  }

  if (selectedBreakdown) {
    return [selectedBreakdown];
  }

  return selectedProperties || [];
};

const computeNextBreakdowns = (
  current: string[],
  index: number,
  incoming: Breakdown | Breakdown[] | null
): string[] => {
  const next = [...(current ?? [])];
  const value = normalize(incoming);

  if (isInBound(next, index) && typeof next[index] !== 'undefined') {
    const replaced = next
      .map((item, i) => (i === index ? value : item))
      .filter((v): v is Breakdown => Boolean(v));
    return dedupe(replaced);
  }

  if (!value) return next;

  if (next.includes(value)) {
    return next.filter((v) => v !== value);
  }

  return dedupe([...next, value]);
};

export type BreakdownSelectBaseProps = Omit<
  DropdownProps,
  'options' | 'children' | 'value' | 'open'
> &
  Pick<
    MenuProps,
    | 'selectedKeys'
    | 'hiddenKeys'
    | 'onAction'
    | 'dependencies'
    | 'MenuSectionHeaderComponent'
    | 'groups'
  > & {
    selectionMode: 'single' | 'multiple';
    value?: string[];
    onChange: (value: string[]) => void;
    options: IMenuItem<Breakdown>[];
    index?: number;
    isActive?: boolean;
    open?: boolean;
    prefix?: string;
    filter?: string;
    onFilterChange?: (filter: string | undefined) => void;
    exclude?: string[];
    withAdId?: boolean;
    disabledKeys?: Breakdown[];
    maxSelectedPropertiesToShow?: number;
    selectedProperties?: IMenuItem<string>[];
    adsAccounts?: AdsAccount[];
    shouldShowCustomBreakdown?: boolean;
    onBreakdownCreate?: (index: number, customBreakdow?: CustomBreakdown) => void;
    sort?: UseMenuSearch<IMenusItem>['sort'];
    onClose?: () => void;
    selectedBreakdown?: IMenuItem<string>;
  };

export const BreakdownSelectBase = memo((props: BreakdownSelectBaseProps) => {
  const {
    adsAccounts,
    value: allBreakdowns,
    index = -1,
    prefix,
    isActive,
    dragConfig,
    selectionMode,
    open,
    filter,
    onFilterChange,
    groups,
    selectedKeys,
    hiddenKeys,
    disabledKeys: propDisabledKeys,
    sort,
    onAction,
    MenuSectionHeaderComponent,
    dependencies,
    shouldShowCustomBreakdown,
    selectedProperties,
    selectedBreakdown,
    ...rest
  } = props;

  const withCreate = Boolean(props.onBreakdownCreate);
  const analytics = useAnalytics();

  useComparativeReport({ withCreate, openCustomBreakdownForm: () => props.onBreakdownCreate?.(0) });

  const hasValue =
    isInBound(allBreakdowns ?? [], index) && typeof allBreakdowns?.[index] !== 'undefined';

  const { onChange } = props;
  const handleChange = useCallback(
    (value: Breakdown | Breakdown[] | null) => {
      const nextValue = computeNextBreakdowns(allBreakdowns ?? [], index, value);
      onChange(nextValue);
    },
    [allBreakdowns, index, onChange]
  );

  const { MenuSectionHeaderComponent: sectionHeaderComponent } = useSectionHeaders({
    adsAccounts,
    onOpenChange: props.onOpenChange || (() => undefined)
  });

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'white'}
      weight={hasValue ? 'outline' : 'ghost'}
      width={'350px'}
      withChevron={false}
      icon={hasValue ? null : PlusIcon}
      label={
        hasValue ? (
          <DropdownMenuLabel
            placeholder={'Custom breakdown'}
            prefix={prefix}
            selectedProperties={getSelectedProperties({
              value: allBreakdowns?.[index],
              selectedBreakdown,
              selectedProperties
            })}
            open={open || isActive}
            multiple={selectionMode === 'multiple'}
          />
        ) : (
          <span>Add breakdown</span>
        )
      }
      dragConfig={dragConfig}
      open={open}
      {...rest}
      iconProps={{
        ...rest.iconProps,
        className: classNames(
          rest.iconProps?.className,
          index >= 0 ? '' : 'group-hover/dropdown:text-secondary-950'
        )
      }}
      buttonProps={{
        isActive: isActive || open,
        'data-userflow-id': 'group-by-popover',
        flex: true,
        'data-testid':
          index === 0 ? 'select-breakdown-dropdown' : 'select-secondary-breakdown-dropdown',
        ...rest.buttonProps
      }}
      data-test-id={
        index === 0 ? 'select-breakdown-dropdown' : 'select-secondary-breakdown-dropdown'
      }
      onOpenChange={props.onOpenChange}
    >
      <DropdownMenuSearchField
        autoFocus={open}
        value={filter || ''}
        placeholder={'Search breakdowns...'}
        aria-label={'Search breakdowns'}
        onChange={onFilterChange}
      />
      {withCreate ? (
        <div className={'mx-2 mt-1 gap-2 flex flex-grow flex-col'}>
          <Button
            data-testid={'create-breakdown-button'}
            className={classNames(
              'w-full text-left text-sm text-gray-800 group-hover/button:text-black font-normal justify-between',
              shouldShowCustomBreakdown ? 'bg-neutral-100 border-neutral-100' : ''
            )}
            size={'sm'}
            color={'white'}
            weight={'ghost'}
            onClick={() => {
              props.onBreakdownCreate?.(index);
              analytics.track('report.custom-breakdown.create.click');
              rest.onOpenChange(false);
            }}
          >
            Create custom breakdown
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
        disabledKeys={propDisabledKeys}
        hiddenKeys={hiddenKeys}
        emptyList={filter ? <MenuSearchEmptyResult /> : 'No groupings found'}
        sortFn={sort}
        onAction={onAction || (handleChange as (key: MenuKey | MenuKey[]) => void)}
        data-userflow-id={'group-by-dropdown'}
        MenuSectionHeaderComponent={MenuSectionHeaderComponent || sectionHeaderComponent}
        dependencies={dependencies}
      />
    </Dropdown>
  );
});

export type BreakdownSelectSingleProps = Omit<
  BreakdownSelectBaseProps,
  'children' | 'selectionMode' | 'index' | 'value' | 'onChange'
> & {
  value?: Breakdown;
  maxSelectedPropertiesToShow?: number;
  actions?: ActionButtonProps['action'][];
  onChange: (value: Breakdown | null) => void;
  shouldShowCustomBreakdown?: boolean;
};

export const BreakdownSelectSingle = memo((props: BreakdownSelectSingleProps) => {
  const {
    value: singleValue,
    maxSelectedPropertiesToShow = 3,
    options: finalOptions,
    isActive,
    buttonProps: triggerButtonProps,
    onChange,
    onOpenChange,
    dragConfig,
    actions,
    shouldShowCustomBreakdown,
    prefix,
    isStatic
  } = props;

  const allBreakdowns = singleValue ? [singleValue] : [];

  const {
    open,
    groups,
    filter,
    value,
    hiddenKeys,
    selectedKeys,
    disabledKeys,
    selectedProperties,
    onFilterChange: _onFilterChange,
    sort
  } = useDropdownMenu({
    value: shouldShowCustomBreakdown ? [] : allBreakdowns,
    options: finalOptions,
    withMultiple: false,
    onChange: (newValue) => {
      const singleBreakdown = Array.isArray(newValue) ? newValue[0] : newValue;
      onChange((singleBreakdown as Breakdown) || null);
    }
  });

  const handleSelect = useCallback(
    (value: Breakdown | Breakdown[] | null) => {
      const singleBreakdown = Array.isArray(value) ? value[0] : value;
      onChange((singleBreakdown as Breakdown) || null);
    },
    [onChange]
  );

  const { MenuSectionHeaderComponent } = useSectionHeaders({
    adsAccounts: props.adsAccounts,
    onOpenChange: onOpenChange || (() => undefined)
  });

  return (
    <BreakdownSelectBase
      index={0}
      value={allBreakdowns}
      options={finalOptions}
      shouldShowCustomBreakdown={shouldShowCustomBreakdown}
      prefix={prefix}
      isActive={isActive}
      isStatic={isStatic}
      buttonProps={triggerButtonProps}
      onChange={() => undefined}
      onBreakdownCreate={props.onBreakdownCreate}
      onClose={props.onClose}
      adsAccounts={props.adsAccounts}
      maxSelectedPropertiesToShow={maxSelectedPropertiesToShow}
      selectedProperties={selectedProperties}
      selectedBreakdown={props.selectedBreakdown}
      disabledKeys={props.disabledKeys as Breakdown[]}
      withAdId={props.withAdId}
      exclude={props.exclude}
      selectionMode='single'
      open={open}
      onOpenChange={onOpenChange}
      filter={filter}
      onFilterChange={_onFilterChange}
      groups={groups}
      selectedKeys={selectedKeys}
      hiddenKeys={hiddenKeys}
      sort={sort}
      onAction={(key) => handleSelect(key as Breakdown)}
      MenuSectionHeaderComponent={MenuSectionHeaderComponent}
      dependencies={[groups, value, disabledKeys, hiddenKeys, filter, 'single', sort, handleSelect]}
      actions={actions}
      dragConfig={dragConfig}
    />
  );
});

export type BreakdownSelectMultipleProps = Omit<
  BreakdownSelectBaseProps,
  'selectionMode' | 'selectedProperties' | 'actions'
> & {
  maxSelectedPropertiesToShow?: number;
};

export const BreakdownSelectMultiple = memo((props: BreakdownSelectMultipleProps) => {
  const {
    value: allBreakdowns = [],
    options: finalOptions,
    index = -1,
    onChange,
    onOpenChange
  } = props;

  const hasValue = typeof allBreakdowns?.[index] !== 'undefined';

  const {
    open,
    groups,
    filter,
    value,
    hiddenKeys,
    selectedKeys,
    disabledKeys,
    onFilterChange,
    sort
  } = useDropdownMenu({
    value: index === 0 ? [] : hasValue ? allBreakdowns?.[index] : allBreakdowns,
    options: finalOptions,
    withMultiple: true,
    onChange: onChange as (value: MenuKey | MenuKey[]) => void
  });

  const handleChange = useCallback(
    (value: Breakdown | Breakdown[] | null) => {
      const nextValue = computeNextBreakdowns(allBreakdowns ?? [], index, value);
      onChange(nextValue);
    },
    [allBreakdowns, index, onChange]
  );

  const { MenuSectionHeaderComponent } = useSectionHeaders({
    adsAccounts: props.adsAccounts,
    onOpenChange: onOpenChange || (() => undefined)
  });

  return (
    <BreakdownSelectBase
      {...props}
      selectionMode='multiple'
      open={open}
      onOpenChange={onOpenChange}
      filter={filter}
      onFilterChange={onFilterChange}
      groups={groups}
      selectedKeys={selectedKeys}
      hiddenKeys={hiddenKeys}
      disabledKeys={disabledKeys as Breakdown[]}
      sort={sort}
      onAction={handleChange as (key: MenuKey | MenuKey[]) => void}
      MenuSectionHeaderComponent={MenuSectionHeaderComponent}
      dependencies={[
        groups,
        value,
        disabledKeys,
        hiddenKeys,
        filter,
        'multiple',
        sort,
        handleChange
      ]}
    />
  );
});
