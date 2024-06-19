import {
  ArrowTrendingUpIcon,
  ChartBarIcon,
  Squares2X2Icon,
  TableCellsIcon
} from '@heroicons/react/24/outline';
import React from 'react';
import { ListBox, ListBoxItem, Text } from 'react-aria-components';
import { Button, ButtonGroup } from '#/packages/ui';
import { Icon } from '#/packages/ui/src/components/Icon';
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
    Icon: (props) => (
      <Icon
        icon={
          <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 22 22' {...props}>
            <path
              fill='currentColor'
              strokeWidth={3}
              fill-rule='evenodd'
              d='M3.75 3a.75.75 0 0 0-1.5 0v14.22a2.53 2.53 0 0 0 2.53 2.53H19a.75.75 0 0 0 0-1.5H4.78a1.03 1.03 0 0 1-1.03-1.03V3Zm4 3a.75.75 0 0 0-1.5 0v9a.75.75 0 0 0 1.5 0V6ZM11 2.25a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM15.75 11a.75.75 0 0 0-1.5 0v4a.75.75 0 0 0 1.5 0v-4Z'
              clip-rule='evenodd'
            ></path>
          </svg>
        }
      />
    )
  },
  [ChartType.BAR_STACKED]: {
    title: 'Stacked Bar',
    Icon: (props) => (
      <Icon
        icon={
          <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 22 22' {...props}>
            <path
              strokeWidth={'2'}
              fill='currentColor'
              fill-rule='evenodd'
              d='M3 2.25a.75.75 0 0 1 .75.75v14.22a1.03 1.03 0 0 0 1.03 1.03H19a.75.75 0 0 1 0 1.5H4.78a2.53 2.53 0 0 1-2.53-2.53V3A.75.75 0 0 1 3 2.25Zm4 7a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0v-5A.75.75 0 0 1 7 9.25ZM7.75 6a.75.75 0 0 0-1.5 0v1a.75.75 0 0 0 1.5 0V6ZM11 8.25a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75ZM11.75 3a.75.75 0 0 0-1.5 0v3a.75.75 0 0 0 1.5 0V3ZM15 13.25a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75ZM15.75 8a.75.75 0 0 0-1.5 0v3a.75.75 0 0 0 1.5 0V8Z'
              clip-rule='evenodd'
            ></path>
          </svg>
        }
      />
    )
  },
  [ChartType.LINE]: {
    title: 'Line',
    Icon: (props) => (
      <Icon
        icon={
          <svg
            data-name='Layer 1'
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 22 22'
            {...props}
          >
            <path
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.5'
              d='M5.59 15.46l4.92-5.66 4.05 2.98L19 8.33'
            ></path>
            <path
              d='M19 19H4.78A1.78 1.78 0 0 1 3 17.22V3'
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.5'
            ></path>
          </svg>
        }
      />
    )
  },
  [ChartType.LINE_STACKED]: {
    title: 'Stacked Line',
    Icon: (props) => (
      <Icon
        icon={
          <svg
            data-name='Layer 1'
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 22 22'
            {...props}
          >
            <path
              d='M19 19H4.78A1.78 1.78 0 0 1 3 17.22V3'
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.5'
            ></path>
            <path
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.5'
              d='M5.59 15.45l5.37-5.2 3.6 2.97L19 8.33M5.59 10.12l4.92-4.76 3.6 2.97L19 3'
            ></path>
          </svg>
        }
      />
    )
  },
  [ChartType.TABLE]: {
    title: 'Table',
    Icon: TableCellsIcon
  },
  [ChartType.GALLERY]: {
    title: 'Gallery',
    // Icon: (props) => (
    //   <Icon
    //     icon={
    //       <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' {...props}>
    //         <path d='M4.25 2A2.25 2.25 0 0 0 2 4.25v2.5A2.25 2.25 0 0 0 4.25 9h2.5A2.25 2.25 0 0 0 9 6.75v-2.5A2.25 2.25 0 0 0 6.75 2h-2.5Zm0 9A2.25 2.25 0 0 0 2 13.25v2.5A2.25 2.25 0 0 0 4.25 18h2.5A2.25 2.25 0 0 0 9 15.75v-2.5A2.25 2.25 0 0 0 6.75 11h-2.5Zm9-9A2.25 2.25 0 0 0 11 4.25v2.5A2.25 2.25 0 0 0 13.25 9h2.5A2.25 2.25 0 0 0 18 6.75v-2.5A2.25 2.25 0 0 0 15.75 2h-2.5Zm0 9A2.25 2.25 0 0 0 11 13.25v2.5A2.25 2.25 0 0 0 13.25 18h2.5A2.25 2.25 0 0 0 18 15.75v-2.5A2.25 2.25 0 0 0 15.75 11h-2.5'></path>
    //       </svg>
    //     }
    //   />
    // )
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
