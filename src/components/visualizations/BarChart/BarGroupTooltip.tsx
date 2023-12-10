import React from 'react';
import classNames from 'classnames';
import { ModelFields } from '#/src/api/datamodel';
import { ChartTooltip, ChartTooltipProps } from '../ChartTooltip';
import { MetricsList } from '#/src/components/visualizations/MetricsList';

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
      breakDown={tooltipData?.breakDown}
      adsCount={tooltipData?.adsCount}
      thumbnailUrl={tooltipData?.thumbnailUrl}
    >
      <MetricsList
        items={tooltipData?.barGroup.bars}
        modelFields={modelFields}
        colorScale={colorScale}
      />
    </ChartTooltip>
  );
};
