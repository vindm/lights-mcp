import { Group } from '@visx/group';
import { Line } from '@visx/shape';
import { AnyScaleBand } from '@visx/shape/lib/types';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import AdvancedBarGroup from '#/src/components/visualizations/BarChart/AdvancedBarGroup';
import { BarChartTooltip } from '#/src/components/visualizations/BarChart/BarChartTooltip';
import { MotionBarStack } from '#/src/components/visualizations/BarChart/MotionBarStack';
import { useBarsTooltip } from '#/src/components/visualizations/BarChart/useBarsTooltip';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { SvgElementProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { ColorScale } from '#/src/components/visualizations/utils';
import { VisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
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
    xBandwidth: number;
    xScale: AnyScaleBand;
    seriesScale: AnyScaleBand;
    yScale: Record<string, AnyScaleBand>;
    colorScale: ColorScale;
    xColorScale: ColorScale;
    modelFieldsMap?: ModelFieldsMap;
    adsAccountId?: AdsAccount['id'];
    openData: ((item: any) => void) | undefined;
    focusedXAxisKey?: any;
    focusedSeriesAxisKey?: any;
    setFocusedSeriesAxisKey(focusedKey: any): void;
    setFocusedXAxisKey(focusedKey: any): void;
  } & Pick<VisualizationFocusedAxesState, 'disableToolTip'> &
    Pick<IVisualizationData, 'data' | 'keys' | 'showPlaceholder' | 'includeThumbnail'>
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
    disableToolTip,
    modelFieldsMap,
    adsAccountId,
    showPlaceholder,
    includeThumbnail,
    openData
  } = props;

  const {
    containerRef,
    tooltipOpen,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    hideTooltip,
    handleBarsPointerMove
  } = useBarsTooltip();

  const adsAccount = useWorkspaceAdsAccount(adsAccountId);
  const shouldIncludeThumbnail = modelFieldsMap?.get(seriesKey)?.includeThumbnail;

  const focusedBarStack = tooltipData?.barGroup.barStacks.find((stack) =>
    stack.bars
      ? stack.bars.some((bar) => bar.key === focusedXAxisKey)
      : stack.key === focusedXAxisKey
  );
  const focusedBar = focusedBarStack?.bars.find((bar) => bar.key === focusedXAxisKey);

  return (
    <>
      <svg
        ref={containerRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={'relative z-10'}
      >
        <Group left={left} top={top}>
          <AdvancedBarGroup
            data={data}
            keys={keys}
            keyGroups={keyGroups}
            height={yMax}
            x0={(d) => d[xKey as string]}
            x0Scale={xScale}
            x1Scale={seriesScale}
            yScale={yScale}
            color={colorScale}
          >
            {(barGroups) => (
              <g
                pointerEvents={'bounding-box'}
                onPointerMove={
                  showPlaceholder || disableToolTip
                    ? undefined
                    : (e) => {
                        const barGroupElem = e.target.closest('.bars-group');
                        const barGroupIndex = barGroupElem.dataset.groupIndex;
                        const barGroup = barGroups?.[barGroupIndex];
                        const barGroupData = data?.[barGroupIndex];

                        const barElem = e.target.closest('.bar');
                        const barIndex = barElem?.dataset.groupKey;

                        setFocusedXAxisKey(barIndex ?? null);
                        setFocusedSeriesAxisKey(barGroupData?.[xKey] ?? null);

                        if (barGroup) {
                          handleBarsPointerMove(e, {
                            barGroup: barGroup,
                            colorScale,
                            adsCount: barGroupData.countAdId,
                            breakDown: barGroupData[xKey as string],
                            breakdownField: modelFieldsMap?.get(xKey),
                            thumbnailUrl: barGroupData.thumbnailUrl
                          });
                        } else {
                          hideTooltip();
                        }
                      }
                }
                onPointerLeave={() => {
                  hideTooltip();
                  setFocusedXAxisKey(null);
                  setFocusedSeriesAxisKey(null);
                }}
                onClick={(e) => {
                  const barGroupElem = e.target.closest('.bars-group');
                  const barGroupIndex = barGroupElem.dataset.groupIndex;

                  openData?.(data[barGroupIndex]);
                }}
              >
                <AnimatePresence>
                  {barGroups.map((barGroup, barGroupIndex) => {
                    return (
                      <g
                        key={barGroup.index}
                        id={`bar-group-${barGroup.index}-${xKey}`}
                        className={'bars-group cursor-pointer group/bars'}
                        data-group-index={barGroup.index}
                      >
                        <BarGroupOverlay
                          left={barGroup.x0}
                          top={0 - top - 1}
                          width={xBandwidth}
                          height={height + 2}
                          focused={focusedSeriesAxisKey === barGroup.key}
                        />
                        {barGroup.barStacks.map((stack, stackIndex) => {
                          const index =
                            barGroup.index * barGroup.barStacks.length + (stackIndex + 1);

                          return (
                            <MotionBarStack
                              key={`${barGroup.index}-${stackIndex}`}
                              id={`${barGroup.index}-${stackIndex}-${xKey}`}
                              index={index}
                              yMax={yMax}
                              x={stack.x}
                              y={stack.y}
                              width={stack.width}
                              height={stack.height}
                              bars={stack.bars}
                              loading={showPlaceholder}
                              focusedXAxisKey={focusedXAxisKey}
                              setFocusedXAxisKey={setFocusedXAxisKey}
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
              </g>
            )}
          </AdvancedBarGroup>
        </Group>
        {focusedBar ? (
          <Line
            x1={0}
            x2={width}
            y1={focusedBar.y + top}
            y2={focusedBar.y + top}
            className={classNames('stroke-black/5', 'pointer-events-none')}
          />
        ) : null}
      </svg>
      <BarChartTooltip
        colorScale={colorScale}
        xColorScale={xColorScale}
        isOpen={tooltipOpen}
        includeThumbnail={includeThumbnail}
        shouldIncludeThumbnail={shouldIncludeThumbnail}
        tooltipData={tooltipData}
        tooltipLeft={tooltipLeft}
        tooltipTop={tooltipTop}
        focusedKey={focusedXAxisKey}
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
