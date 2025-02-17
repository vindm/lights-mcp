import { scaleBand, scaleLinear } from '@visx/scale';
import { useMemo } from 'react';
import {
  VERTICAL_TEXT_WIDTH,
  isBottomBarVertical
} from '#/src/components/visualizations/BarChart/useBottomBarLayout';
import { calculateDynamicWidth } from '#/src/components/visualizations/BarChart/utils';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';

const Y_AXIS_WIDTH = 55;
export const useXAxis = (props) => {
  const {
    xKeys,
    data,
    count,
    width,
    withLeftYAxis,
    withRightYAxis,
    withBottomAxis,
    withoutOuterPadding,
    includeThumbnail
  } = props;

  const firstKey = buildDataAxisKey(data?.[0], xKeys);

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

  const dataWithComparison = useMemo(
    () =>
      data?.[0]?.previousPeriod
        ? [...data, ...data.map((d) => ({ ...d, ...d.previousPeriod }))]
        : data,
    [data]
  );

  const finalData = dataWithComparison;

  const xMax = calculateDynamicWidth(finalData?.length, count, bodyWidth);

  const xScale = useMemo(
    () =>
      scaleBand<string>({
        domain: Array.from(
          new Set((finalData || []).map((d) => buildDataAxisKey(d, xKeys) || 'None'))
        ),
        paddingOuter: withoutOuterPadding ? 0 : paddingScale(finalData.length * count),
        range: [0, xMax]
      }),
    [finalData, xKeys, xMax, count, paddingScale, withoutOuterPadding]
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
    margin: useMemo(() => ({ left: marginLeft, right: marginRight }), [marginLeft, marginRight]),
    xScale: finalXScale,
    isVertical
  };
};
