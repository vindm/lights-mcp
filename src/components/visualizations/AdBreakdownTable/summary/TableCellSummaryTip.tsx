import { format as numeral } from 'd3-format';
import React from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

export const TableCellSummaryTip: React.FC<{
  value: number;
  breakdown: Breakdown;
  avg?: number;
  shouldBeMore?: boolean;
}> = (props) => {
  const { value, avg = 0, shouldBeMore } = props;

  const diff = Math.abs((value - avg) / avg);
  const positive = shouldBeMore ? value > avg : avg > value;

  return (
    <span>
      Diff from avg{' '}
      <span className={value === avg ? '' : positive ? 'text-green-400' : 'text-red-300'}>
        {value === avg ? '' : value > avg ? '+' : '-'}
        {value === avg ? 0 : numeral(diff < 0.01 ? '.2~%' : '.0~%')(diff)}
      </span>
    </span>
  );
};
