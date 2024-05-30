import { format } from 'date-fns';
import React, { useContext } from 'react';
import { ChartTooltip } from '#/src/components/visualizations/Chart/ChartTooltip';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { getFieldLabel } from '#/src/components/visualizations/LineChart/uitls';
import { useModelFields } from '#/src/hooks/useModelFields';

export const LineChartTooltip = (props) => {
  const { tooltipOpen, tooltipData, tooltipLeft, tooltipTop, xKey, yKey, label } = props;

  const { adsAccount, includeThumbnail } = useContext(LineChartContext);
  const { modelFieldsMap } = useModelFields(adsAccount?.id);
  const currency = adsAccount?.currency || 'USD';

  return (
    <ChartTooltip
      isOpen={tooltipOpen}
      place={'bottom'}
      positionStrategy={'fixed'}
      position={{
        x: (tooltipLeft || 0) + 4,
        y: (tooltipTop || 0) + 10
      }}
      breakDown={tooltipData?.key}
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
            modelFieldsMap &&
            getFieldLabel(yKey, tooltipData?.[yKey], modelFieldsMap, currency)}
        </div>
      </div>
    </ChartTooltip>
  );
};
