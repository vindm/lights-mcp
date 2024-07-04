import { Group } from '@visx/group';
import { AnyScaleBand } from '@visx/shape/lib/types';
import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useContext } from 'react';
import { classNames, useWhyDidYouUpdate } from '#/packages/ui';
import { BarChartSeriesAxisBottom } from '#/src/components/visualizations/BarChart/BarChartSeriesAxisBottom';
import { BarChartTooltip } from '#/src/components/visualizations/BarChart/BarChartTooltip';
import { BarLabel } from '#/src/components/visualizations/BarChart/MotionBar';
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
    seriesAxisHeight: number;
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
    openMedia: ((item: any) => void) | undefined;
    focusedSeriesAxisKey?: string;
    setFocusedSeriesAxisKey(key?: string | null): void;
    focusedXAxisKey?: string;
    setFocusedXAxisKey(key?: string | null): void;
  } & Pick<IVisualizationData, 'data' | 'keys' | 'showPlaceholder' | 'includeThumbnail'>
> = React.memo((props) => {
  const {
    width,
    height,
    seriesAxisHeight,
    left = 0,
    top = 0,
    data,
    keys,
    keyGroups,
    percentage,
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
    openData,
    openMedia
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
    colorScale,
    yScale,
    relative: percentage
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

  const focusedBarStack = tooltipData?.barStacks.find((stack) =>
    stack.bars
      ? stack.bars.some((bar) => bar.key === focusedXAxisKey)
      : stack.key === focusedXAxisKey
  );
  const focusedBar = focusedBarStack?.bars.find((bar) => bar.key === focusedXAxisKey);

  const handlePointerClick = useCallback(
    (e: React.SyntheticEvent) => {
      const barGroupElem = e.target.closest('.bars-group-trigger');
      const barGroupIndex = barGroupElem.dataset.groupIndex;

      openData?.(data[barGroupIndex]);
    },
    [openData, data]
  );

  return (
    <div
      ref={containerRef}
      onPointerMove={showPlaceholder || disableToolTip ? undefined : handleBarsPointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handlePointerClick}
    >
      <BarChartSeries
        top={top}
        left={left}
        width={width}
        height={height}
        xBandwidth={xBandwidth}
        yMax={yMax}
        barGroups={barGroups}
        focusedBar={focusedBar}
        showPlaceholder={showPlaceholder}
        focusedXAxisKey={focusedXAxisKey}
        focusedSeriesAxisKey={focusedSeriesAxisKey}
        modelFieldsMap={modelFieldsMap}
        adsAccount={adsAccount}
      />
      <BarChartSeriesAxisBottom
        data={data}
        width={width}
        height={seriesAxisHeight}
        numTicks={data.length}
        xScale={xScale}
        xBandwidth={xBandwidth}
        xColorScale={xColorScale}
        breakdownField={seriesKey ? modelFieldsMap?.get(seriesKey) : undefined}
        includeThumbnail={includeThumbnail}
        showPlaceholder={showPlaceholder}
        focusedKey={focusedSeriesAxisKey}
        setFocusedKey={setFocusedSeriesAxisKey}
        openData={openData}
        openMedia={openMedia}
      />
      <BarChartTooltip
        xKey={xKey}
        data={data}
        colorScale={colorScale}
        xColorScale={xColorScale}
        isOpen={tooltipOpen}
        includeThumbnail={includeThumbnail}
        shouldIncludeThumbnail={shouldIncludeThumbnail || false}
        barGroup={tooltipData}
        tooltipLeft={tooltipLeft}
        tooltipTop={tooltipTop}
        focusedKey={focusedXAxisKey}
        focusedSeriesAxisKey={focusedSeriesAxisKey}
        adsAccount={adsAccount}
      />
    </div>
  );
});

const BarChartSeries = React.memo((props) => {
  const {
    left,
    top,
    width,
    height,
    xBandwidth,
    yMax,
    barGroups,
    focusedBar,
    showPlaceholder,
    focusedXAxisKey,
    focusedSeriesAxisKey,
    modelFieldsMap,
    adsAccount
  } = props;
  useWhyDidYouUpdate('BarChartSeries', props);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={'relative z-10'}
    >
      <Group left={left} top={top} className={'group/chart'} pointerEvents={'bounding-box'}>
        <AnimatePresence>
          {barGroups.map((barGroup) => {
            return (
              <g key={barGroup.index} pointerEvents={'none'}>
                <Group
                  id={`bar-group-${barGroup.key}`}
                  className={classNames(
                    'bar-group',
                    'bars-group-trigger cursor-pointer group/bars',
                    !focusedSeriesAxisKey || focusedSeriesAxisKey === barGroup.key
                      ? 'opacity-100'
                      : 'opacity-70'
                  )}
                  data-group-index={barGroup.index}
                  data-group-key={barGroup.xKey}
                  pointerEvents={'bounding-box'}
                >
                  <BarGroupOverlay
                    left={barGroup.x0}
                    top={0 - 1}
                    width={xBandwidth}
                    height={height - top + 2}
                    focused={focusedSeriesAxisKey === barGroup.key}
                  />
                  <AnimatePresence>
                    {barGroup.barStacks.map((stack) => (
                      <MotionBarStack
                        key={`${barGroup.index}-${stack.index}-stack`}
                        id={`${barGroup.index}-${stack.index}`}
                        index={barGroup.index * barGroup.barStacks.length + (stack.index + 1)}
                        yMax={yMax}
                        x={stack.x}
                        y={stack.y}
                        width={stack.width}
                        height={stack.height}
                        bars={stack.bars}
                        loading={showPlaceholder}
                        selected={focusedSeriesAxisKey === barGroup.key}
                        focusedXAxisKey={focusedXAxisKey}
                      />
                    ))}
                  </AnimatePresence>
                </Group>
                <g pointerEvents={'none'}>
                  {showPlaceholder
                    ? null
                    : barGroup.barStacks.map((stack) => (
                        <BarLabel
                          key={`${barGroup.index}-${stack.index}-label`}
                          x={stack.x}
                          y={stack.y}
                          width={stack.width}
                          opacity={
                            (
                              !focusedXAxisKey
                                ? stack.width > 40
                                : stack.bars.some((bar) => focusedXAxisKey === bar.key)
                            )
                              ? 1
                              : 0
                          }
                        >
                          {getFieldLabel(
                            stack.key,
                            stack.value,
                            modelFieldsMap,
                            adsAccount?.currency
                          )}
                        </BarLabel>
                      ))}
                </g>
              </g>
            );
          })}
        </AnimatePresence>
      </Group>
      <AnimatePresence>
        {focusedBar ? <BarChartLine top={top} width={width} focusedBar={focusedBar} /> : null}
      </AnimatePresence>
    </svg>
  );
});

const BarChartLine = React.memo(
  (props: { top: number; width: number; focusedBar: { x: number; y: number } }) => {
    const { top, width, focusedBar } = props;

    return (
      <motion.line
        x1={0}
        x2={width}
        pointerEvents={'none'}
        className={classNames('stroke-primary-5/30', 'pointer-events-none')}
        transition={{
          duration: 0.5,
          delay: 0.3
        }}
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
      />
    );
  }
);

const BarGroupOverlay: React.FC<
  SvgElementProps & {
    focused?: boolean;
  }
> = React.memo((props) => {
  const { width, height, left, top, focused } = props;

  return (
    <rect
      x={left}
      y={top}
      width={width}
      height={height}
      strokeLinecap={'round'}
      strokeLinejoin={'round'}
      pointerEvents={'none'}
      className={classNames(
        'fill-transparent opacity-60 transition-all pointer-events-none',
        focused ? 'fill-gray-100' : 'hover:fill-gray-100',
        focused ? 'stroke-neutral-2 stroke-[0_1px]' : 'hover:stroke-neutral-2 hover:stroke-[0_1px]'
      )}
    />
  );
});
