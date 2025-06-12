import { useCallback, useMemo } from 'react';
import {
  DropdownMenu,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps,
  Icon,
  MenuKey,
  MenuSearchEmptyResult,
  MenuSectionHeader,
  MenuSectionHeaderProps,
  useDropdownMenu
} from '#/packages/ui';
import { SuperAdsIconSvg } from '#/packages/ui/src/icons/SuperAdsIcon';
import { MetricCard, getMetricCardDataFromField } from './MetricCard';
import { MetricsDropdownOption } from './MetricsDropdown';

export type MetricsDropdownContentProps = Omit<DropdownProps, 'children'> &
  Pick<DropdownMenuProps, 'selectionMode'> & {
    selectedKeys?: MenuKey[];
    hiddenKeys?: MenuKey[];
    disabledKeys?: MenuKey[];
    onAction?: (value: MenuKey | MenuKey[]) => void;
    onSelectionChange?: (value: MenuKey | MenuKey[]) => void;
    options: MetricsDropdownOption[];
    placeholder?: string;
    menuProps?: Omit<
      DropdownMenuProps,
      'selectedKeys' | 'selectionMode' | 'onAction' | 'onSelectionChange'
    >;
    extra?: React.ReactNode;
    withSearch?: boolean;
  };

export const MetricsDropdownContent: React.FC<MetricsDropdownContentProps> = (props) => {
  const {
    options,
    menuProps,
    selectedKeys: initialSelectedKeys,
    disabledKeys: initialDisabledKeys,
    selectionMode = 'multiple',
    placeholder = 'Search metric...',
    onAction,
    onSelectionChange,
    extra,
    withSearch = true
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

  const MenuSectionHeaderComponent = useCallback(
    (menuSectionHeaderComponentProps: MenuSectionHeaderProps) => {
      const isSuperadsMetrics = menuSectionHeaderComponentProps.group === 'Superads scores metrics';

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
    <div className='relative flex max-h-[460px] flex-col bg-white'>
      {withSearch && (
        <div className='w-full shrink-0'>
          <DropdownMenuSearchField
            autoFocus={open}
            value={filter}
            placeholder={placeholder}
            aria-label={placeholder}
            onChange={(e) => onFilterChange(e?.target?.value)}
          />
        </div>
      )}

      <div className='max-h-[360px] h-[360px] min-h-[360px] overflow-y-auto w-full'>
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
          className='w-[340px] max-w-[340px]'
          {...menuProps}
        />
      </div>

      <div className='w-full shrink-0'>{extra}</div>
    </div>
  );
};
