import { format } from 'date-fns';
import React, { useContext } from 'react';
import { ChartTooltip } from '#/src/components/visualizations/Chart/ChartTooltip';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { getFieldLabel } from '#/src/components/visualizations/LineChart/uitls';

export const LineChartTooltip = (props) => {
  const { tooltipOpen, tooltipData, tooltipLeft, tooltipTop, width, xKey, yKey, xScale, label } =
    props;

  const { currency, modelFields, breakdown, includeThumbnail } = useContext(LineChartContext);

  const isLeft = xScale(tooltipData?.[xKey]) > width / 2;

  return (
    <ChartTooltip
      isOpen={tooltipOpen}
      place={isLeft ? 'left' : 'right'}
      position={{
        x: (tooltipLeft || 0) + (isLeft ? 5 : 12),
        y: tooltipTop || 0
      }}
      breakDown={tooltipData?.[breakdown]}
      adsCount={tooltipData?.countAdId}
      thumbnailUrl={tooltipData?.thumbnailUrl}
      includeThumbnail={includeThumbnail}
    >
      <div className={'flex items-center gap-x-1'}>
        <div className={'grow'}>Date</div>
        <div>{tooltipData?.[xKey] && format(tooltipData?.[xKey], 'MMM d')}</div>
      </div>
      <div className={'flex items-center gap-x-1'}>
        <div className={'grow'}>{label}</div>
        <div>
          {tooltipData &&
            modelFields &&
            getFieldLabel(yKey, tooltipData?.[yKey], modelFields, currency)}
        </div>
      </div>
    </ChartTooltip>
  );
};
