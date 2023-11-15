import React from 'react';
import classNames from 'classnames';
import { ArrowTrendingUpIcon, ChartBarIcon, TableCellsIcon } from '@heroicons/react/20/solid';
import { ChartType } from '#/src/hooks/AdBreakdownModel';

const VIEWS = [
  ChartType.BAR,
  ChartType.LINE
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
  }
};

export const ReportViewSwitcher = (props) => {
  const { value, onChange } = props;

  return (
    <span className='isolate inline-flex rounded-md shadow-sm'>
      {VIEWS.map((view, i) => {
        const { Icon, title } = VIEWS_DECL[view];

        return (
          <button
            title={title}
            className={classNames(
              'relative -ml-px inline-flex items-center px-3 py-2 text-sm font-semibold ring-1 ring-inset ring-gray-300',
              i === 0 ? 'rounded-l-md' : '',
              i === VIEWS.length - 1 ? 'rounded-r-md' : '',
              view === value ? 'bg-black text-white' : 'bg-white hover:bg-gray-50'
            )}
            onClick={() => onChange(view)}
          >
            <Icon className='h-4 w-4' />
          </button>
        );
      })}
    </span>
  );
};
