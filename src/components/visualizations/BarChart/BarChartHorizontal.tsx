import { Group } from '@visx/group';
import { AnyScaleBand } from '@visx/shape/lib/types';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import AdvancedBarGroup from '#/src/components/visualizations/BarChart/AdvancedBarGroup';
import { BarGroupTooltip } from '#/src/components/visualizations/BarChart/BarGroupTooltip';
import { MotionBar } from '#/src/components/visualizations/BarChart/MotionBar';
import { useBarsTooltip } from '#/src/components/visualizations/BarChart/useBarsTooltip';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { SvgElementProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { ModelField } from '#/src/types/ModelField';
import { AdsAccount } from '#/src/types/Workspace';

export const BarChartHorizontal: React.FC<
  {
    top?: number;
    left?: number;
    width: number;
    height: number;
    xKey: string;
    yMax: number;
    xBandwidth: number;
    xScale: AnyScaleBand;
    seriesScale: AnyScaleBand;
    yScale: Record<string, AnyScaleBand>;
    colorScale: (key: string, index: number) => string;
    modelFields?: ModelField[];
    adsAccountId?: AdsAccount['id'];
    disableToolTip?: boolean;
    openData: ((item: any) => void) | undefined;
  } & Pick<IVisualizationData, 'data' | 'keys' | 'showPlaceholder' | 'includeThumbnail'>
> = (props) => {
  const {
    width,
    height,
    left = 0,
    top = 0,
    data,
    keys,
    keyGroups,
    xKey,
    yMax,
    xBandwidth,
    xScale,
    seriesScale,
    yScale,
    colorScale,
    modelFields,
    adsAccountId,
    showPlaceholder,
    disableToolTip = showPlaceholder,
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
            modelFields={modelFields}
            height={yMax}
            x0={(d) => d[xKey as string]}
            x0Scale={xScale}
            x1Scale={seriesScale}
            yScale={yScale}
            color={colorScale}
          >
            {(barGroups) =>
              barGroups.map((barGroup, barGroupIndex) => {
                const handlePointerMove = (e: React.PointerEvent<SVGGElement>) => {
                  if (disableToolTip) {
                    return;
                  }

                  handleBarsPointerMove(e, {
                    barGroup,
                    adsCount: data[barGroupIndex].countAdId,
                    breakDown: data[barGroupIndex][xKey as string],
                    thumbnailUrl: data[barGroupIndex].thumbnailUrl
                  });
                };

                return (
                  <Group
                    key={`bar-group-${barGroup.index}-${xKey}`}
                    className={'cursor-pointer group/bars'}
                    left={barGroup.x0}
                    pointerEvents={'bounding-box'}
                    onPointerMove={handlePointerMove}
                    onPointerLeave={hideTooltip}
                    onClick={() => openData?.(data[barGroupIndex])}
                  >
                    <BarGroupOverlay
                      left={0}
                      top={0 - top - 1}
                      width={xBandwidth}
                      height={height + 2}
                    />
                    {/*<MotionBar*/}
                    {/*  key={`bar-group-${barGroupIndex}`}*/}
                    {/*  x={0}*/}
                    {/*  y={0}*/}
                    {/*  width={xBandwidth}*/}
                    {/*  height={height}*/}
                    {/*  index={barGroup.index}*/}
                    {/*  radius={16}*/}
                    {/*>*/}
                    <AnimatePresence>
                      {barGroup.bars.map((bar, barIndex) => {
                        const index = barGroupIndex * keys.length + barIndex;

                        console.log(bar, index);

                        return (
                          <MotionBar
                            key={`bar-group-${barGroupIndex}-${barIndex}`}
                            x={bar.x}
                            y={bar.y}
                            yMax={yMax}
                            index={index}
                            label={
                              showPlaceholder || typeof bar.groupValue === 'undefined'
                                ? undefined
                                : getFieldLabel(bar.key, bar.groupValue, modelFields)
                            }
                            className={
                              showPlaceholder
                                ? `animate-pulse`
                                : `group-hover/bars:drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]`
                            }
                            color={bar.color}
                            width={bar.width}
                            height={bar.height}
                            radius={0}
                          />
                        );
                      })}
                    </AnimatePresence>
                    {/*</MotionBar>*/}
                  </Group>
                );
              })
            }
          </AdvancedBarGroup>
        </Group>
      </svg>
      <BarGroupTooltip
        colorScale={colorScale}
        isOpen={tooltipOpen}
        includeThumbnail={includeThumbnail}
        tooltipData={tooltipData}
        position={{ x: tooltipLeft, y: tooltipTop }}
        modelFields={modelFields}
        adsAccountId={adsAccountId}
      />
    </>
  );
};

const BarGroupOverlay: React.FC<SvgElementProps> = (props) => {
  const { width, height, left, top } = props;

  return (
    <rect
      x={left}
      y={top}
      width={width}
      height={height}
      strokeLinecap={'round'}
      strokeLinejoin={'round'}
      // className={'fill-transparent'}
      className={classNames(
        'fill-transparent opacity-60 transition-all pointer-events-none',
        'group-hover/bars:fill-gray-100 group-hover/bars:drop-shadow-xl',
        'group-hover/bars:stroke-neutral-2 group-hover/bars:stroke-[0_1px]',
        'group-hover/bars:absolute'
      )}
    />
  );
};
