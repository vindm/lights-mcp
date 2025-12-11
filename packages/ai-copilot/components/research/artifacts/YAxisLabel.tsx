import React from 'react';
import { getFormatUnit } from '#/packages/model-field/utils/format/getFormatUnit';

export const YAxisLabel = (props) => {
  const { index, title, color, viewBox, format, currency } = props;

  const isRight = index > 0;
  const label = index > 1 && title.length > 4 ? `${title.slice(0, 4)}...` : title;
  const unit = getFormatUnit(format, currency);

  return (
    <g transform={`translate(${viewBox.x + (isRight ? -0 : 60)}, ${viewBox.y - 16})`}>
      <circle cx={isRight ? 0 : 0} cy={-4} r={4} className={`fill-${color}`} />
      <text
        x={isRight ? -8 : 8}
        y={0}
        className='text-xs font-sans fill-gray-600'
        textAnchor={isRight ? 'end' : 'start'}
      >
        {label}
        {unit ? ` (${unit})` : ''}
      </text>
    </g>
  );
};
