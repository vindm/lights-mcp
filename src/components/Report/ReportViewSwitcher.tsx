import React from 'react';
import classNames from 'classnames';
import {
  ArrowTrendingUpIcon,
  ChartBarIcon,
  TableCellsIcon,
  Squares2X2Icon
} from '@heroicons/react/20/solid';
import { ChartType } from '#/src/hooks/AdBreakdownModel';
import Button from '#/src/components/Button';

const VIEWS = [
  ChartType.BAR,
  ChartType.LINE
  // ChartType.GALLERY
  // ChartType.TABLE
];

const VIEWS_DECL = {
  [ChartType.BAR]: {
    title: 'Bar',
    Icon: ChartBarIcon
  },
  [ChartType.LINE]: {
    title: 'Line',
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

export const ReportViewSwitcher = (props) => {
  const { value, onChange } = props;

  return (
    <span className='isolate inline-flex rounded-md shadow-sm'>
      {VIEWS.map((view, i) => {
        const { Icon, title } = VIEWS_DECL[view];

        return (
          <Button
            key={view}
            title={title}
            plain
            className={classNames(
              'relative -ml-px inline-flex items-center px-3 py-1.5 text-sm font-semibold rounded-none  focus-visible:outline-offset-0',
              i === 0 ? 'rounded-l-md' : '',
              i === VIEWS.length - 1 ? 'rounded-r-md' : '',
              view === value
                ? 'bg-black text-white'
                : 'bg-white hover:bg-gray-50 border border-black'
            )}
            onClick={() => onChange(view)}
          >
            <Icon className='h-4 w-4' />
          </Button>
        );
      })}
    </span>
  );
};
