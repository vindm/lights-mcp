import React from 'react';
import classNames from 'classnames';
import { ModelFields } from '#/src/api/datamodel';
import { ChartTooltip, ChartTooltipProps } from '../ChartTooltip';
import { getLabelForBar } from './utils';

export interface BarGroupTooltipData extends Omit<ChartTooltipProps, 'children'> {
  barGroup: { bars: { key: string }[] };
}

export const BarGroupTooltip: React.FC<{
  isOpen: boolean;
  colorScale: (key: string) => string;
  position: { x: number; y: number };
  modelFields?: ModelFields[];
  tooltipData?: BarGroupTooltipData;
}> = (props) => {
  const { isOpen, position, tooltipData, modelFields, colorScale } = props;

  return (
    <ChartTooltip
      noArrow
      isOpen={isOpen}
      position={position}
      title={tooltipData?.title}
      adsCount={tooltipData?.adsCount}
      thumbnailUrl={tooltipData?.thumbnailUrl}
    >
      <div className={'flex flex-col gap-y-2'}>
        {tooltipData?.barGroup.bars.map((bar) => {
          return (
            <div key={bar.key} className={'flex items-center gap-x-1'}>
              <div
                className={classNames(
                  'w-4 h-4 mr-1 inline-block rounded-full',
                  `bg-${colorScale(bar.key)}`
                )}
              />
              <div className={'grow'}>
                {modelFields?.find((it) => it.propertyName === bar.key)?.name as React.ReactNode}
              </div>
              <div className={'ml-3'}>{getLabelForBar(bar, modelFields)}</div>
            </div>
          );
        })}
      </div>
    </ChartTooltip>
  );
};
