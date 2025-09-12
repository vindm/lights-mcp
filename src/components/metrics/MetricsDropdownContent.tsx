import { useMemo } from 'react';
import { MenuSectionHeaderWithSuperadsScores } from '#/packages/report/components/MenuSectionHeaderWithSuperadsScores';
import {
  DropdownMenu,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps,
  MenuKey,
  MenuSearchEmptyResult,
  useDropdownMenu
} from '#/packages/ui';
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

  return (
    <div
      className='relative flex max-h-[460px] flex-col bg-white'
      data-userflow-id={'metrics-dropdown-content'}
    >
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
          MenuSectionHeaderComponent={MenuSectionHeaderWithSuperadsScores}
          className='w-[340px] max-w-[340px]'
          {...menuProps}
        />
      </div>

      <div className='w-full shrink-0'>{extra}</div>
    </div>
  );
};
