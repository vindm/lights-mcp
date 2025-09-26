import { XMarkIcon } from '@heroicons/react/24/outline';
import { SortingState } from '@tanstack/react-table';
import { useCallback, useContext, useMemo } from 'react';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ModelField } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Dropdown, DropdownMenu, DropdownMenuLabel, MenuSeparator } from '#/packages/ui';
import { ActionButton } from '#/packages/ui/src/components/Dropdown/ActionButton';
import { ColSorter, sortTipByDir } from '../../AdBreakdownTable/th/ColSorter';
import { useTableDataFields } from '../../AdBreakdownTable/useTableDataFields';
import { useTableSort } from '../../AdBreakdownTable/useTableSort';
import { ChartContext } from '../ChartContext';

const getSortDirection = (sortConfig: SortingState, propertyName: Breakdown) => {
  const sortItem = sortConfig.find((it) => it.id === propertyName);

  if (!sortItem) return false;

  return sortItem.desc ? 'desc' : 'asc';
};

const setSortDirection = (sortConfig: SortingState, propertyName: Breakdown, remove?: boolean) => {
  const sortItem = sortConfig.find((it) => it.id === propertyName);

  if (sortItem?.desc === false || remove) {
    return sortConfig.filter((it) => it.id !== propertyName);
  }

  if (sortItem?.desc)
    return sortConfig.map((it) => ({
      ...it,
      desc: it.id === propertyName ? false : it.desc
    }));

  return [...sortConfig, { id: propertyName, desc: true }];
};

// TODO: Try to avoid using model

export const SortBy = ({ model }: { model: AdBreakdownModel }) => {
  const { adsAccountIds, breakdowns } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const { sortConfig, handleSortChange } = useTableSort({ model, breakdowns });
  const columns = useTableDataFields({ model });

  const handleSortItemClick = useCallback(
    (field: ModelField, remove?: boolean) => {
      handleSortChange((sortConfig) =>
        setSortDirection(sortConfig, field?.propertyName as Breakdown, remove)
      );
    },
    [handleSortChange]
  );

  const createSortItem = useCallback(
    (field: ModelField) => {
      const sortDir = getSortDirection(sortConfig, field?.propertyName as Breakdown);

      return {
        id: field?.propertyName,
        label: <span className='truncate text-left w-[calc(100%-16px)]'>{field?.name}</span>,
        extra: (
          <div className='flex gap-1'>
            {sortDir !== false && sortConfig.length > 1 && (
              <ActionButton
                action={{
                  size: 'xs',
                  icon: XMarkIcon,
                  onClick: () => handleSortItemClick(field, true),
                  tip: { content: 'Remove sort', positionStrategy: 'fixed' },
                  showOnHover: true
                }}
              />
            )}
            <ColSorter
              className='!ml-auto !my-0 !mr-0 !p-0 group-hover:!my-0 group-hover:!p-0 !w-fit'
              sortDir={sortDir}
              data-th-id={field?.propertyName}
              weight={'inline'}
              onClick={() => handleSortItemClick(field)}
              tip={null}
            />
          </div>
        ),
        tip: {
          content: sortTipByDir[sortDir || 'nodir'],
          positionStrategy: 'fixed',
          place: 'left'
        },
        buttonProps: {
          component: 'div',
          className: '[&>div]:gap-6 max-w-[220px] truncate font-normal'
        },
        onClick: () => handleSortItemClick(field)
      };
    },
    [handleSortItemClick, sortConfig]
  );

  const groups = useMemo(() => {
    const breakdownItems = modelFieldsMap
      ? columns
          .filter((column) => breakdowns?.includes(column?.propertyName as Breakdown))
          .map((column) => createSortItem(modelFieldsMap.get(column?.propertyName) as ModelField))
      : [];

    const nonBreakdownItems = modelFieldsMap
      ? columns
          .filter((column) => !breakdowns?.includes(column?.propertyName as Breakdown))
          .map((column) => createSortItem(modelFieldsMap.get(column?.propertyName) as ModelField))
      : [];

    return [{ items: breakdownItems, className: 'pb-0' }, { items: nonBreakdownItems }];
  }, [columns, breakdowns, createSortItem, modelFieldsMap]);

  const selectedProperties = useMemo(() => {
    return sortConfig.map((it) => ({
      id: it?.id,
      label: columns.find((field) => field?.propertyName === it.id)?.name
    }));
  }, [sortConfig, columns]);

  return (
    <Dropdown
      size={'sm'}
      color={'white'}
      weight={'outline'}
      label={
        <DropdownMenuLabel
          selectedProperties={selectedProperties}
          placeholder={'Add sort'}
          prefix={'Sort by:'}
          multiple
        />
      }
      withChevron
    >
      <DropdownMenu groups={groups} />
      <MenuSeparator />
      <div className='text-xs px-4 pt-1.5 pb-2.5 max-w-[220px] text-gray-500'>
        Add more metrics to the report to see more sorting options
      </div>
    </Dropdown>
  );
};
