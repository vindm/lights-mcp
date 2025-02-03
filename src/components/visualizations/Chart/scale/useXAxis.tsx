import { scaleBand, scaleLinear } from '@visx/scale';
import { useMemo } from 'react';
import {
  VERTICAL_TEXT_WIDTH,
  isBottomBarVertical
} from '#/src/components/visualizations/BarChart/useBottomBarLayout';
import { calculateDynamicWidth } from '#/src/components/visualizations/BarChart/utils';

const Y_AXIS_WIDTH = 55;
export const useXAxis = (props) => {
  const {
    xKey,
    data,
    count,
    width,
    withLeftYAxis,
    withRightYAxis,
    withBottomAxis,
    withoutOuterPadding,
    includeThumbnail
  } = props;

  const firstKey = data?.[0]?.[xKey];

  const marginLeft = withLeftYAxis ? Y_AXIS_WIDTH : 0;
  const marginRight = withRightYAxis ? Y_AXIS_WIDTH : 0;

  const bodyWidth = width - marginLeft - marginRight;
  const offset = useMemo(
    () => ({
      left: withLeftYAxis ? Y_AXIS_WIDTH : 0,
      right: withRightYAxis ? Y_AXIS_WIDTH : 0
    }),
    [withLeftYAxis, withRightYAxis]
  );
  const paddingScale = useMemo(
    () =>
      scaleLinear({
        clamp: true,
        domain: [1, 20],
        range: [(2 * width) / 4000, 0.1]
      }),
    [width]
  );

  const dataWithComparison = data?.[0]?.previousPeriod
    ? [...data, ...data.map((d) => ({ ...d, ...d.previousPeriod }))]
    : data;

  const finalData = dataWithComparison;

  const xMax = calculateDynamicWidth(finalData?.length, count, bodyWidth);

  const xScale = useMemo(
    () =>
      scaleBand<string>({
        domain: Array.from(new Set((finalData || []).map((d) => (xKey && d[xKey]) || 'None'))),
        paddingOuter: withoutOuterPadding ? 0 : paddingScale(finalData.length * count),
        range: [0, xMax]
      }),
    [finalData, xKey, xMax, count, paddingScale, withoutOuterPadding]
  );

  const xBandwidth = xScale.bandwidth();
  const isVertical = isBottomBarVertical(xBandwidth) || (!includeThumbnail && xBandwidth < 117);

  const finalXScale = useMemo(() => {
    if (!isVertical) {
      return xScale;
    }

    const xMin = Math.max(
      0,
      withBottomAxis ? VERTICAL_TEXT_WIDTH - xScale(firstKey) - xBandwidth / 2 - marginLeft : 0
    );
    const xMax = calculateDynamicWidth(
      finalData?.length,
      count,
      width - Math.max(marginLeft, xMin) - marginRight
    );

    const newXScale = xScale.copy();

    newXScale.range([xMin, xMax]);

    return newXScale;
  }, [isVertical, xScale, firstKey, finalData, count, marginLeft, marginRight, width]);

  const [finalXMin, finalXMax] = finalXScale.range();
  const finalXBandwidth = finalXScale.bandwidth();
  const xMaxWithOffset = finalXMax + offset.left + offset.right;
  const hasScroll = finalXMax > bodyWidth;

  return {
    xMax: xMaxWithOffset,
    xBandwidth: finalXBandwidth,
    hasScroll,
    offset,
    margin: { left: marginLeft, right: marginRight },
    xScale: finalXScale,
    isVertical
  };
};
