import { AxisBottom, TickRendererProps } from '@visx/axis';
import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { useContext } from 'react';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { BarChartContext } from '#/src/components/visualizations/BarChart/BarChartContext';
import { SVGLabel, SVGThumbnail } from '#/src/components/visualizations/BarChart/SVGThumbnail';
import {
  axisLineClassName,
  formatBreakdownLabel,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';

export const BarChartSeriesAxisBottom: React.FC<{
  width: number;
  height: number;
  xScale: AnyScaleBand;
  numTicks?: number;
}> = (props) => {
  const { numTicks, height, width, xScale } = props;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <AxisBottom
        left={0}
        top={0}
        scale={xScale}
        numTicks={numTicks}
        axisLineClassName={axisLineClassName}
        tickLineProps={{ className: tickLineClassName }}
        tickLabelProps={{ className: tickLabelClassName }}
        tickComponent={(props) => <SeriesTick {...props} />}
      />
    </svg>
  );
};

const SeriesTick = (props: TickRendererProps) => {
  const context = useContext(BarChartContext);
  const item = context.data.find((it) => it[context.breakdown] === props.formattedValue);

  const formatedText = formatBreakdownLabel(context.breakdown, props.formattedValue || '');
  const truncatedText =
    formatedText.length > 15 ? formatedText.substring(0, 15) + '...' : formatedText;

  const loading = formatedText.startsWith('placeholder');

  return (
    <>
      {item && context.includeThumbnail ? (
        <SVGThumbnail
          x={props.x}
          y={props.y}
          size={48}
          loading={loading}
          color={context.xColorScale(item[context.breakdown])}
          href={item?.['thumbnailUrl']}
          clipPath='inset(0% round 2px)'
          xBandwidth={context.xBandwidth}
          onClick={() => context.openMedia(item)}
        />
      ) : null}
      {truncatedText ? (
        <SVGLabel
          x={props.x}
          y={props.y + (item && context.includeThumbnail ? 48 + 14 : 4)}
          width={context.xBandwidth}
          title={truncatedText}
          loading={loading}
          onClick={() => context.openData(item)}
        />
      ) : null}
      {context.includeThumbnail && item ? null : (
        <SVGLabel
          x={props.x}
          y={props.y + 14 + 4 + 4}
          width={context.xBandwidth}
          title={item?.countAdId && getAdBreakdownItemsCountLabel(item)}
          loading={loading}
          className={'fill-gray-500'}
          onClick={() => context.openData(item)}
        />
      )}
    </>
  );
};
