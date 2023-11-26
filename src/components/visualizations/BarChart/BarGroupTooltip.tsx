import React from 'react';
import { ModelFields } from '#/src/api/datamodel';
import { ChartTooltip, ChartTooltipProps } from '#/src/components/visualizations/ChartTooltip';
import { getLabelForBar } from './getLabelForBar';

export interface BarGroupTooltipData extends Omit<ChartTooltipProps, 'children'> {
  barGroup: { bars: { color: string; key: string }[] };
}

export const BarGroupTooltip: React.FC<{
  isOpen: boolean;
  position: { x: number; y: number };
  modelFields?: ModelFields[];
  tooltipData?: BarGroupTooltipData;
}> = (props) => {
  const { isOpen, position, tooltipData, modelFields } = props;

  return (
    <ChartTooltip
      noArrow
      isOpen={isOpen}
      variant={'light'}
      position={position}
      place={'right'}
      title={tooltipData?.title}
      adsCount={tooltipData?.adsCount}
      thumbnailUrl={tooltipData?.thumbnailUrl}
    >
      <div className={'flex flex-col gap-y-2'}>
        {tooltipData?.barGroup.bars.map((bar) => {
          return (
            <div key={bar.key} className={'flex items-center gap-x-1'}>
              <div
                className='w-4 h-4 mr-1 inline-block rounded-full'
                style={{ backgroundColor: bar.color }}
              />
              <div className={'grow'}>
                {modelFields?.find((it) => it.propertyName === bar.key)?.name as React.ReactNode}
              </div>
              <div>{getLabelForBar(bar, modelFields)}</div>
            </div>
          );
        })}
        <div className={'flex'}></div>
      </div>
    </ChartTooltip>
  );
};
