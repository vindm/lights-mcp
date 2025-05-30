import { PlusIcon } from '@heroicons/react/20/solid';
import { PencilIcon } from '@heroicons/react/24/outline';
import React, { memo, useCallback, useMemo } from 'react';
import { SUPERADS_SCORE_GROUP_NAME } from '#/packages/model-field/constants/superadsScore';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps,
  IMenuItem,
  Icon,
  MenuKey,
  MenuSearchEmptyResult,
  MenuSectionHeader,
  MenuSectionHeaderProps,
  classNames,
  useDropdownMenu
} from '#/packages/ui';
import { SuperAdsIconSvg } from '#/packages/ui/src/icons/SuperAdsIcon';
import { MetricCard, getMetricCardDataFromField } from './MetricCard';

export type MetricsDropdownOption = IMenuItem & {
  value: MenuKey;
  label: string;
  description?: string;
  display: string;
};

export type MetricsDropdownProps = Omit<DropdownProps, 'children'> &
  Pick<DropdownMenuProps, 'selectionMode'> & {
    selectedKeys?: MenuKey[];
    hiddenKeys?: MenuKey[];
    disabledKeys?: MenuKey[];
    onAction?: (value: MenuKey) => void;
    onSelectionChange?: (value: MenuKey | MenuKey[]) => void;
    display?: 'edit' | 'add';
    options: MetricsDropdownOption[];
    placeholder?: string;
    menuProps?: Omit<
      DropdownMenuProps,
      'selectedKeys' | 'selectionMode' | 'onAction' | 'onSelectionChange'
    >;
  };

export const MetricsDropdown: React.FC<MetricsDropdownProps> = memo((props) => {
  const {
    options,
    display,
    menuProps,
    selectedKeys: initialSelectedKeys,
    disabledKeys: initialDisabledKeys,
    selectionMode = 'multiple',
    placeholder = 'Search metric...',
    onAction,
    onSelectionChange,
    buttonProps,
    ...rest
  } = props;

  const items = useMemo<MetricsDropdownOption[]>(
    () =>
      options.map(({ description, ...option }) => {
        const metricData =
          description &&
          getMetricCardDataFromField({
            name: option.label,
            description: description
          });

        return {
          ...option,
          id: option.value,
          tooltip: metricData ? <MetricCard {...metricData} /> : null
        };
      }),
    [options]
  );

  const {
    setValue,
    open,
    groups,
    filter,
    hiddenKeys,
    selectedKeys,
    disabledKeys,
    onFilterChange,
    sort
  } = useDropdownMenu({
    options: items,
    selectedKeys: initialSelectedKeys,
    disabledKeys: initialDisabledKeys,
    withMultiple: selectionMode === 'multiple',
    onChange: onSelectionChange
  });

  const icon = useMemo(() => {
    if (display == 'edit') {
      return (props) => (
        <PencilIcon
          {...props}
          className={classNames(props.className, 'w-3 h-3 m-0.5')}
          strokeWidth={2}
        />
      );
    } else if (selectionMode == 'multiple' || display === 'add') {
      return PlusIcon;
    } else {
      return undefined;
    }
  }, [selectionMode, display]);

  const MenuSectionHeaderComponent = useCallback(
    (menuSectionHeaderComponentProps: MenuSectionHeaderProps) => {
      const isSuperadsMetrics = menuSectionHeaderComponentProps.group
        ?.toString()
        .includes(SUPERADS_SCORE_GROUP_NAME);

      return (
        <MenuSectionHeader
          {...menuSectionHeaderComponentProps}
          group={
            isSuperadsMetrics ? (
              <div className={'inline-flex items-center gap-x-2'}>
                <Icon
                  icon={SuperAdsIconSvg}
                  iconProps={{
                    className: 'w-4 h-4 p-px shrink-0 bg-secondary-200 rounded-[3.5px]'
                  }}
                />
                <span>
                  {menuSectionHeaderComponentProps.group?.toString().replace(' metrics', '')}
                </span>
              </div>
            ) : (
              menuSectionHeaderComponentProps.group
            )
          }
        />
      );
    },
    []
  );

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'white'}
      weight={selectedKeys?.length ? 'ghost' : 'outline'}
      width={'350px'}
      buttonProps={{
        flex: true,
        ...buttonProps
      }}
      icon={icon}
      label={display == 'edit' ? 'Change metrics' : 'Add metric'}
      {...rest}
    >
      <DropdownMenuSearchField
        autoFocus={open}
        value={filter}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => onFilterChange(e?.target?.value)}
      />
      <DropdownMenu
        groups={groups}
        autoFocus={false}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        hiddenKeys={hiddenKeys}
        collapseMode={'single'}
        selectionMode={selectionMode}
        onAction={onAction}
        onSelectionChange={setValue}
        emptyList={filter ? <MenuSearchEmptyResult /> : undefined}
        sortFn={sort}
        data-userflow-id={`metrics-dropdown-menu`}
        MenuSectionHeaderComponent={MenuSectionHeaderComponent}
        {...menuProps}
      />
    </Dropdown>
  );
});
