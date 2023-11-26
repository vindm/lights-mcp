import React from 'react';
import { ModelFields } from '#/src/api/datamodel';
import { Tooltip } from '#/src/components/Tooltip';
import { getLabelForBar } from './getLabelForBar';

export interface BarGroupTooltipData {
  title: string;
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
    <Tooltip noArrow isOpen={isOpen} variant={'light'} position={position} place={'right'}>
      <div className={'flex flex-col gap-y-2 max-w-[240px]'}>
        <h3 className={'text-sm font-semibold break-all'}>{tooltipData?.title}</h3>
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
      </div>
    </Tooltip>
  );
};
