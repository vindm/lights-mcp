import { Group } from '@visx/group';
import { AnyScaleBand } from '@visx/shape/lib/types';
import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useContext } from 'react';
import { classNames } from '#/packages/ui';
import { BarChartTooltip } from '#/src/components/visualizations/BarChart/BarChartTooltip';
import { MotionBarStack } from '#/src/components/visualizations/BarChart/MotionBarStack';
import { useBarGroups } from '#/src/components/visualizations/BarChart/series/useBarGroups';
import { useBarsTooltip } from '#/src/components/visualizations/BarChart/useBarsTooltip';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { SvgElementProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { AdsAccount } from '#/src/types/AdsAccount';

export const BarChartBody: React.FC<
  {
    top?: number;
    left?: number;
    width: number;
    height: number;
    yMax: number;
    keyGroups: string[][];
    xKey: string;
    seriesKey: string | null;
    xBandwidth: number;
    xScale: AnyScaleBand;
    seriesScale: AnyScaleBand;
    yScale: Record<
      string,
      ScaleLinear<string | number, number> | ScaleLogarithmic<string | number, number>
    >;
    colorScale: ColorScale;
    xColorScale: ColorScale;
    adsAccountId?: AdsAccount['id'];
    openData: ((item: any) => void) | undefined;
    focusedSeriesAxisKey?: string;
    setFocusedSeriesAxisKey(key?: string | null): void;
    focusedXAxisKey?: string;
    setFocusedXAxisKey(key?: string | null): void;
  } & Pick<IVisualizationData, 'data' | 'keys' | 'showPlaceholder' | 'includeThumbnail'>
> = React.memo((props) => {
  const {
    width,
    height,
    left = 0,
    top = 0,
    data,
    keys,
    keyGroups,
    xKey,
    focusedXAxisKey,
    focusedSeriesAxisKey,
    setFocusedSeriesAxisKey,
    setFocusedXAxisKey,
    yMax,
    xBandwidth,
    xScale,
    seriesKey,
    seriesScale,
    yScale,
    colorScale,
    xColorScale,
    adsAccountId,
    showPlaceholder,
    includeThumbnail,
    openData
  } = props;

  const { disableToolTip } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFields(adsAccountId);

  const barGroups = useBarGroups({
    data,
    keys,
    keyGroups,
    height: yMax,
    xKey,
    x0Scale: xScale,
    x1Scale: seriesScale,
    yScale
  });

  const {
    containerRef,
    tooltipOpen,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    handlePointerLeave,
    handleBarsPointerMove
  } = useBarsTooltip({
    barGroups,
    focusedXAxisKey,
    focusedSeriesAxisKey,
    setFocusedXAxisKey,
    setFocusedSeriesAxisKey
  });

  const adsAccount = useWorkspaceAdsAccount(adsAccountId);
  const shouldIncludeThumbnail = seriesKey && modelFieldsMap?.get(seriesKey)?.includeThumbnail;

  const focusedBarStack = tooltipData?.barGroup.barStacks.find((stack) =>
    stack.bars
      ? stack.bars.some((bar) => bar.key === focusedXAxisKey)
      : stack.key === focusedXAxisKey
  );
  const focusedBar = focusedBarStack?.bars.find((bar) => bar.key === focusedXAxisKey);

  const handlePointerClick = useCallback(
    (e: React.SyntheticEvent) => {
      const barGroupElem = e.target.closest('.bars-group');
      const barGroupIndex = barGroupElem.dataset.groupIndex;

      openData?.(data[barGroupIndex]);
    },
    [openData, data]
  );

  return (
    <>
      <svg
        ref={containerRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={'relative z-10'}
      >
        <Group
          left={left}
          top={top}
          className={'group/chart'}
          pointerEvents={'bounding-box'}
          onPointerMove={showPlaceholder || disableToolTip ? undefined : handleBarsPointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handlePointerClick}
        >
          <AnimatePresence>
            {barGroups.map((barGroup) => {
              return (
                <g
                  key={barGroup.index}
                  id={`bar-group-${barGroup.index}`}
                  className={'bars-group cursor-pointer group/bars'}
                  data-group-index={barGroup.index}
                  data-group-key={barGroup.xKey}
                >
                  <BarGroupOverlay
                    left={barGroup.x0}
                    top={0 - top - 1}
                    width={xBandwidth}
                    height={height + 2}
                    focused={focusedSeriesAxisKey === barGroup.key}
                  />
                  {barGroup.barStacks.map((stack) => {
                    const index = barGroup.index * barGroup.barStacks.length + (stack.index + 1);

                    return (
                      <MotionBarStack
                        key={`${barGroup.index}-${stack.index}`}
                        id={`${barGroup.index}-${stack.index}-${xKey}`}
                        index={index}
                        yMax={yMax}
                        x={stack.x}
                        y={stack.y}
                        width={stack.width}
                        height={stack.height}
                        bars={stack.bars}
                        colorScale={colorScale}
                        loading={showPlaceholder}
                        selected={focusedSeriesAxisKey === barGroup.key}
                        focusedXAxisKey={focusedXAxisKey}
                        focusedSeriesAxisKey={focusedSeriesAxisKey}
                        label={
                          showPlaceholder
                            ? undefined
                            : getFieldLabel(
                                stack.bars[0].key,
                                stack.value,
                                modelFieldsMap,
                                adsAccount?.currency
                              )
                        }
                      />
                    );
                  })}
                </g>
              );
            })}
          </AnimatePresence>
        </Group>
        <AnimatePresence>
          {focusedBar ? (
            <motion.line
              x1={0}
              x2={width}
              transition={{ delay: 0.3, duration: 0.25 }}
              initial={{
                y1: focusedBar.y + top,
                y2: focusedBar.y + top,
                opacity: 0
              }}
              exit={{
                y1: focusedBar.y + top + 50,
                y2: focusedBar.y + top + 50,
                opacity: 0
              }}
              animate={{
                y1: focusedBar.y + top,
                y2: focusedBar.y + top,
                opacity: 1
              }}
              className={classNames('stroke-primary-5/30', 'pointer-events-none')}
            />
          ) : null}
        </AnimatePresence>
      </svg>
      <BarChartTooltip
        xKey={xKey}
        data={data}
        colorScale={colorScale}
        xColorScale={xColorScale}
        isOpen={tooltipOpen}
        includeThumbnail={includeThumbnail}
        shouldIncludeThumbnail={shouldIncludeThumbnail || false}
        barGroup={tooltipData?.barGroup}
        tooltipLeft={tooltipLeft}
        tooltipTop={tooltipTop}
        focusedKey={focusedXAxisKey}
        focusedSeriesAxisKey={focusedSeriesAxisKey}
        adsAccount={adsAccount}
      />
    </>
  );
});

const BarGroupOverlay: React.FC<
  SvgElementProps & {
    focused?: boolean;
  }
> = (props) => {
  const { width, height, left, top, focused } = props;

  return (
    <rect
      x={left}
      y={top}
      width={width}
      height={height}
      strokeLinecap={'round'}
      strokeLinejoin={'round'}
      className={classNames(
        'fill-transparent opacity-60 transition-all pointer-events-none',
        focused ? 'fill-gray-100' : 'group-hover/bars:fill-gray-100',
        focused
          ? 'stroke-neutral-2 stroke-[0_1px]'
          : 'group-hover/bars:stroke-neutral-2 group-hover/bars:stroke-[0_1px]',
        focused ? 'absolute' : 'group-hover/bars:absolute'
      )}
    />
  );
};
