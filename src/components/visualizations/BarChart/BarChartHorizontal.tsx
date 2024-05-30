import { Group } from '@visx/group';
import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { Dispatch, SetStateAction } from 'react';
import { classNames } from '#/packages/ui';
import AdvancedBarGroup from '#/src/components/visualizations/BarChart/AdvancedBarGroup';
import { BarGroupTooltip } from '#/src/components/visualizations/BarChart/BarGroupTooltip';
import { MotionBarStack } from '#/src/components/visualizations/BarChart/MotionBarStack';
import { useBarsTooltip } from '#/src/components/visualizations/BarChart/useBarsTooltip';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { SvgElementProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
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
    modelFieldsMap?: ModelFieldsMap;
    adsAccountId?: AdsAccount['id'];
    disableToolTip?: boolean;
    openData: ((item: any) => void) | undefined;
    focusedKey: string | null;
    setFocusedKey: Dispatch<SetStateAction<string | null>>;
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
    modelFieldsMap,
    adsAccountId,
    showPlaceholder,
    disableToolTip = showPlaceholder,
    includeThumbnail,
    openData,
    focusedKey,
    setFocusedKey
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
                  <g
                    key={`bar-group-${barGroup.index}-${xKey}`}
                    id={`bar-group-${barGroup.index}-${xKey}`}
                    className={'cursor-pointer group/bars'}
                    pointerEvents={'bounding-box'}
                    onPointerMove={handlePointerMove}
                    onPointerOver={() => {
                      setFocusedKey(data[barGroupIndex][xKey]);
                    }}
                    onPointerLeave={() => {
                      hideTooltip();
                      setFocusedKey(null);
                    }}
                    onClick={() => openData?.(data[barGroupIndex])}
                  >
                    <BarGroupOverlay
                      left={barGroup.x0}
                      top={0 - top - 1}
                      width={xBandwidth}
                      height={height + 2}
                      focused={focusedKey === barGroup.key}
                    />

                    {barGroup.barStacks.map((stack, stackIndex) => {
                      const index = barGroup.index * barGroup.barStacks.length + (stackIndex + 1);

                      return (
                        <MotionBarStack
                          key={stackIndex}
                          id={`${barGroup.key}-${index}`}
                          index={index}
                          yMax={yMax}
                          x={stack.x}
                          y={stack.y}
                          width={stack.width}
                          height={stack.height}
                          bars={stack.bars}
                          loading={showPlaceholder}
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
        adsAccountId={adsAccountId}
      />
    </>
  );
};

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
