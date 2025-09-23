import { Squares2X2Icon, TableCellsIcon } from '@heroicons/react/24/outline';
import React, { memo } from 'react';
import { ListBox, ListBoxItem, Text } from 'react-aria-components';
import { ChartType } from '#/packages/model/types/ChartType';
import { Button } from '#/packages/ui';
import { useImmediateItemState } from '#/packages/ui/src/hooks/useImmediateItemState';
import { AreaChartIcon } from '#/packages/ui/src/icons/AreaChartIcon';
import { BarChartIcon } from '#/packages/ui/src/icons/BarChartIcon';
import { LineChartIcon } from '#/packages/ui/src/icons/LineChartIcon';
import { StackedBarChartIcon } from '#/packages/ui/src/icons/StackedBarChartIcon';

const VIEWS = [
  ChartType.BAR,
  ChartType.BAR_STACKED,
  ChartType.LINE,
  ChartType.LINE_STACKED,
  ChartType.GALLERY
];

export const VIEWS_DECL = {
  [ChartType.BAR]: {
    title: 'Bar',
    Icon: BarChartIcon
  },
  [ChartType.BAR_STACKED]: {
    title: 'Stacked Bar',
    Icon: StackedBarChartIcon
  },
  [ChartType.LINE]: {
    title: 'Line',
    Icon: LineChartIcon
  },
  [ChartType.LINE_STACKED]: {
    title: 'Area',
    Icon: AreaChartIcon
  },
  [ChartType.TABLE]: {
    title: 'Table',
    Icon: TableCellsIcon
  },
  [ChartType.GALLERY]: {
    title: 'Gallery',
    Icon: Squares2X2Icon
  },
  [ChartType.PREVIEW]: {
    title: 'Table',
    Icon: TableCellsIcon
  }
};

export const ChartSwitcher: React.FC<{
  value: ChartType;
  onChange: (value: ChartType) => void;
}> = memo((props) => {
  const { value: initialValue, onChange } = props;

  const options = VIEWS.map((view) => {
    const { Icon, title } = VIEWS_DECL[view];

    return { id: view, Icon, title };
  });

  const [value, setValue] = useImmediateItemState<ChartType>(initialValue, onChange);

  return (
    <ListBox
      aria-label='Images'
      items={options}
      selectionMode='single'
      layout='grid'
      className='pt-4 overflow-auto outline-none rounded w-full grid grid-cols-2 gap-2 empty:flex'
      onAction={(key) => setValue(key as ChartType)}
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
          <option.Icon className={'w-5 h-5 '} />
          <Text
            slot='label'
            className='font-medium overflow-hidden text-ellipsis whitespace-nowrap max-w-full block mt-1'
          >
            {option.title}
          </Text>
        </Button>
      )}
    </ListBox>
  );
});
