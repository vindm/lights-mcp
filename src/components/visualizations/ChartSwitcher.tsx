import React from 'react';
import {
  ArrowTrendingUpIcon,
  ChartBarIcon,
  TableCellsIcon,
  Squares2X2Icon
} from '@heroicons/react/20/solid';
import { ButtonGroup } from '#/packages/ui';
import { ChartType } from '#/src/types/ChartType';

const VIEWS = [ChartType.BAR, ChartType.LINE, ChartType.GALLERY];

const VIEWS_DECL = {
  [ChartType.BAR]: {
    title: 'Bar chart',
    Icon: ChartBarIcon
  },
  [ChartType.LINE]: {
    title: 'Line chart',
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
    <ButtonGroup
      options={options}
      value={value as string}
      onChange={(value) => onChange(value as ChartType)}
    />
  );
};
