import { FC } from 'react';
import { Line as BaseLine, LineProps } from 'recharts';

interface ArtifactLineChartLineProps extends LineProps {
  color: string;
}

export const ArtifactLineChartLine: FC<ArtifactLineChartLineProps> = ({ color, ...props }) => (
  <BaseLine
    type='monotone'
    className={`[&>*]:stroke-inherit stroke-${color}`}
    strokeWidth={2}
    connectNulls
    dot={{
      r: 1,
      strokeWidth: 1,
      stroke: 'inherit',
      className: `fill-${color}`
    }}
    activeDot={{
      r: 4,
      strokeWidth: 1,
      stroke: 'inherit',
      className: `stroke-black fill-${color}`
    }}
    {...props}
  />
);
