import React from 'react';
import { Tooltip, TooltipProps, pluralize } from '#/packages/ui';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import { ColorScale } from '#/src/components/visualizations/utils';
import { Breakdown } from '#/src/types/Breakdown';
import { Thumbnail } from '../../Thumbnail';

export type ChartTooltipProps = TooltipProps & {
  breakDown: Breakdown;
  adsCount?: number;
  thumbnailUrl?: string;
  children: React.ReactNode;
  colorScale: ColorScale;
};

export const ChartTooltip: React.FC<ChartTooltipProps> = (props) => {
  const { isOpen, breakDown, thumbnailUrl, adsCount, children, colorScale } = props;

  return (
    <Tooltip place={'right'} variant={'light'} className={'pointer-events-none'} {...props}>
      {isOpen ? (
        <div className={'flex flex-col gap-y-2 min-w-[180px] max-w-[280px]'}>
          <ChartSeriesSnippet
            className={'border-b border-gray-100 pb-3'}
            color={colorScale?.(breakDown)}
            label={breakDown}
            thumbnailUrl={thumbnailUrl}
            countAdId={adsCount}
          />
          {children}
        </div>
      ) : null}
    </Tooltip>
  );
};
