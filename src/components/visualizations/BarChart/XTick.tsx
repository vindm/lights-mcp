import { TickRendererProps } from '@visx/axis';
import React, { useContext, useMemo } from 'react';
import { BarChartContext } from '#/src/components/visualizations/BarChart/BarChartContext';
import { formatBreakdownLabel } from '#/src/components/visualizations/utils';
import { SVGThumbnail } from '#/src/components/visualizations/BarChart/SVGThumbnail';

export const XTick = (props: TickRendererProps) => {
  const context = useContext(BarChartContext);
  const item = useMemo(
    () => context.data.find((it) => it[context.breakdown] === props.formattedValue),
    [context.data, context.breakdown, props.formattedValue]
  );

  // @todo move to formatting logic
  const formatedText = formatBreakdownLabel(context.breakdown, props.formattedValue || '');

  const truncatedText =
    formatedText.length > 15 ? formatedText.substring(0, 15) + '...' : formatedText;

  if (item && context.includeThumbnail && item['thumbnailUrl']) {
    return (
      <SVGThumbnail
        x={props.x}
        y={props.y}
        size={48}
        color={context.xColorScale(item[context.breakdown])}
        title={truncatedText}
        href={item['thumbnailUrl']}
        clipPath='inset(0% round 2px)'
        xBandwidth={context.xBandwidth}
        onClick={() => context.openData(item)}
      />
    );
  } else {
    return (
      <g>
        <text
          textAnchor={'middle'}
          className='text-xs font-sans font-medium truncate'
          x={props.x}
          y={props.y}
          width={context.xBandwidth}
        >
          {truncatedText}
        </text>
      </g>
    );
  }
};
