import React from 'react';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { ModelField } from '#/src/types/ModelField';
import { ChartTooltip, ChartTooltipProps } from '../Chart/ChartTooltip';

export interface BarGroupTooltipData extends Omit<ChartTooltipProps, 'children'> {
  barGroup: { bars: { key: string }[] };
}

export const BarGroupTooltip: React.FC<{
  isOpen: boolean;
  includeThumbnail?: boolean;
  colorScale: (key: string, index: number) => string;
  position: { x: number; y: number };
  modelFields?: ModelField[];
  tooltipData?: BarGroupTooltipData;
}> = (props) => {
  const { isOpen, position, tooltipData, modelFields, colorScale, includeThumbnail } = props;

  return (
    <ChartTooltip
      noArrow
      isOpen={isOpen}
      position={position}
      includeThumbnail={includeThumbnail}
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
