import { XMarkIcon } from '@heroicons/react/24/outline';
import { SortingState } from '@tanstack/react-table';
import { useMemo } from 'react';
import { ModelField } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Button, Dropdown, DropdownMenu, DropdownMenuLabel } from '#/packages/ui';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ColSorter } from '../../AdBreakdownTable/th/ColSorter';
import { useTableDataFields } from '../../AdBreakdownTable/useTableDataFields';
import { useTableSort } from '../../AdBreakdownTable/useTableSort';

export const SortBy = ({ model }: { model: AdBreakdownModel }) => {
  const breakdowns = model.modelData.config.breakdowns;

  const { sortConfig, handleSortChange } = useTableSort({ model, breakdowns });
  const dataFields = useTableDataFields({ model });

  const groups = useMemo(() => {
    const onClick = (field: ModelField, remove?: boolean) => {
      handleSortChange((sortConfig) => {
        console.log({ sortConfig }, field.propertyName);
        const sortItem = sortConfig.find((it) => it.id === field.propertyName);

        if (sortItem?.desc === false || remove) {
          return sortConfig.filter((it) => it.id !== field.propertyName);
        }

        if (sortItem?.desc)
          return sortConfig.map((it) => ({
            ...it,
            desc: it.id === field.propertyName ? false : it.desc
          }));

        return [...sortConfig, { id: field.propertyName, desc: true }];
      });
    };
    const createSortItem = (field: ModelField) => ({
      id: field.propertyName,
      label: <span className='truncate text-left w-[calc(100%-16px)]'>{field.name}</span>,
      extra: (
        <div className='flex gap-1'>
          {getSortDirection(sortConfig, field.propertyName) !== false && sortConfig.length > 1 && (
            <Button
              size={'xs'}
              color={'neutral'}
              noBorder
              weight={'inline'}
              icon={XMarkIcon}
              className='group-hover:opacity-50 opacity-0'
              onClick={() => onClick(field, true)}
              tip={{ content: 'Remove sort' }}
            />
          )}
          <ColSorter
            className='!ml-auto !my-0 !mr-0 !p-0 group-hover:!my-0 group-hover:!p-0 group-hover:!opacity-50 !w-fit'
            sortDir={getSortDirection(sortConfig, field.propertyName)}
            data-th-id={field.propertyName}
            weight={'inline'}
            onClick={() => onClick(field)}
          />
        </div>
      ),
      buttonProps: { className: '[&>div]:gap-6 max-w-[200px] truncate' },
      onClick: () => onClick(field)
    });

    const breakdownItems = dataFields
      .filter((field) => breakdowns.includes(field.propertyName))
      .map(createSortItem);

    const nonBreakdownItems = dataFields
      .filter((field) => !breakdowns.includes(field.propertyName))
      .map(createSortItem);

    return [{ items: breakdownItems, className: 'pb-0' }, { items: nonBreakdownItems }];
  }, [dataFields, breakdowns, sortConfig, handleSortChange]);

  function getSortDirection(sortConfig: SortingState, propertyName: Breakdown) {
    const sortItem = sortConfig.find((it) => it.id === propertyName);

    if (!sortItem) return false;

    return sortItem.desc ? 'desc' : 'asc';
  }

  const selectedProperties = useMemo(() => {
    return sortConfig.map((it) => ({
      id: it.id,
      label: dataFields.find((field) => field.propertyName === it.id)?.name
    }));
  }, [sortConfig, dataFields]);

  return (
    <Dropdown
      size={'sm'}
      color={'white'}
      weight={'outline'}
      label={
        <DropdownMenuLabel
          selectedProperties={selectedProperties}
          placeholder={'Add sort'}
          prefix={'Sort by'}
          multiple
        />
      }
      withChevron
    >
      <DropdownMenu groups={groups} />
    </Dropdown>
  );
};
