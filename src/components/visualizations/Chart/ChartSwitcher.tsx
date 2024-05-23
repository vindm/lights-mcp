import {
  ArrowTrendingUpIcon,
  ChartBarIcon,
  Squares2X2Icon,
  TableCellsIcon
} from '@heroicons/react/20/solid';
import React from 'react';
import { ListBox, ListBoxItem, Text } from 'react-aria-components';
import { Button, ButtonGroup } from '#/packages/ui';
import { ChartType } from '#/src/types/ChartType';

const VIEWS = [
  ChartType.BAR,
  ChartType.BAR_STACKED,
  ChartType.LINE,
  ChartType.LINE_STACKED,
  // ChartType.AREA,
  ChartType.GALLERY
];

export const VIEWS_DECL = {
  [ChartType.BAR]: {
    title: 'Bar',
    Icon: ChartBarIcon
  },
  [ChartType.BAR_STACKED]: {
    title: 'Stacked Bar',
    Icon: ChartBarIcon
  },
  [ChartType.LINE]: {
    title: 'Line',
    Icon: ArrowTrendingUpIcon
  },
  [ChartType.LINE_STACKED]: {
    title: 'Stacked Line',
    Icon: ArrowTrendingUpIcon
  },
  [ChartType.AREA]: {
    title: 'Area',
    Icon: ArrowTrendingUpIcon
  },
  [ChartType.TABLE]: {
    title: 'Table',
    Icon: TableCellsIcon
  },
  [ChartType.GALLERY]: {
    title: 'Gallery',
    Icon: Squares2X2Icon
  }
};

export const ChartSwitcher: React.FC<{
  value?: ChartType;
  onChange?: (value: ChartType) => void;
}> = (props) => {
  const { value, onChange } = props;

  const options = VIEWS.map((view, i) => {
    const { Icon, title } = VIEWS_DECL[view];

    return { id: view, Icon, title };
  });

  return (
    <ListBox
      aria-label='Images'
      items={options}
      selectionMode='single'
      layout='grid'
      className='pt-4 overflow-auto outline-none rounded w-full grid grid-cols-2 gap-2 empty:flex'
      onAction={(value) => onChange(value as ChartType)}
    >
      {(option) => (
        <Button
          color={'tertiary'}
          isActive={value === option.id}
          isStatic={value === option.id}
          component={ListBoxItem}
          textValue={option.title}
          className='p-4 gap-y-1 flex flex-col justify-center items-center relative outline-none'
        >
          <option.Icon className={'w-5 h-5'} />
          <Text
            slot='label'
            className='font-semibold overflow-hidden text-ellipsis whitespace-nowrap max-w-full block mt-1'
          >
            {option.title}
          </Text>
        </Button>
      )}
    </ListBox>
  );

  return (
    <ButtonGroup
      options={options}
      value={value as string}
      onChange={(value) => onChange(value as ChartType)}
    />
  );
};
