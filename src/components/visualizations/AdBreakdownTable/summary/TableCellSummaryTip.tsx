import React from 'react';
import { Breakdown } from '#/src/types/Breakdown';

export const TableCellSummaryTip: React.FC<{
  id: string;
  value: number;
  breakdown: Breakdown;
  summary?: any;
}> = (props) => {
  const { summary, id, value } = props;

  const field = summary[id];
  const avg = (field?.avg || 0) as number;
  const diff = Math.ceil(Math.abs((value - avg) / avg) * 100);
  const positive = field?.shouldBeMore ? value > avg : avg > value;

  return summary[id] ? (
    <span>
      Diff from avg{' '}
      <span className={value === avg ? '' : positive ? 'text-green-400' : 'text-red-300'}>
        {value === avg ? '' : value > avg ? '+' : '-'}
        {value === avg ? 0 : diff}%
      </span>
    </span>
  ) : null;
};
