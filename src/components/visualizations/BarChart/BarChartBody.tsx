import { AxisBottom } from '@visx/axis';
import { Group } from '@visx/group';
import { AnyScaleBand } from '@visx/shape/lib/types';
import { Text } from '@visx/text';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import AdvancedBarGroup from '#/src/components/visualizations/BarChart/AdvancedBarGroup';
import { BarGroupTooltip } from '#/src/components/visualizations/BarChart/BarGroupTooltip';
import { MotionBar } from '#/src/components/visualizations/BarChart/MotionBar';
import { useBarsTooltip } from '#/src/components/visualizations/BarChart/useBarsTooltip';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { XTick } from '#/src/components/visualizations/BarChart/XTick';
import { ChartMargin } from '#/src/components/visualizations/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import {
  axisLineClassName,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { ModelField } from '#/src/types/ModelField';
import { AdsAccount } from '#/src/types/Workspace';

export const BarChartBody: React.FC<
  {
    xKey: string;
    yMax: number;
    height: number;
    margin: ChartMargin;
    dynamicWidth: number;
    xScale: AnyScaleBand;
    seriesScale: AnyScaleBand;
    yScale: Record<string, AnyScaleBand>;
    colorScale: (key: string, index: number) => string;
    modelFields?: ModelField[];
    adsAccount: AdsAccount;
    openData: ((item: any) => void) | undefined;
  } & Pick<IVisualizationData, 'data' | 'keys' | 'showPlaceholder' | 'includeThumbnail'>
> = (props) => {
  const {
    data,
    keys,
    xKey,
    yMax,
    height,
    margin,
    dynamicWidth,
    xScale,
    seriesScale,
    yScale,
    colorScale,
    adsAccount,
    modelFields,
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

  return (
    <>
      <div className={'overflow-x-auto overflow-y-hidden'}>
        <svg
          ref={containerRef}
          width={dynamicWidth}
          height={height}
          viewBox={`0 0 ${dynamicWidth} ${height}`}
        >
          <AxisBottom
            left={0}
            top={yMax + margin.top}
            scale={xScale}
            numTicks={data.length}
            axisLineClassName={axisLineClassName}
            tickLineProps={{ className: tickLineClassName }}
            tickLabelProps={{ className: tickLabelClassName }}
            tickComponent={(props) => <XTick {...props} />}
          />
          <Group top={margin.top} left={0}>
            <AdvancedBarGroup
              data={data}
              keys={keys}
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
                    if (showPlaceholder) {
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
                      className={'fill-white cursor-pointer'}
                      left={barGroup.x0}
                      pointerEvents={'bounding-box'}
                      onPointerMove={handlePointerMove}
                      onPointerLeave={hideTooltip}
                      onClick={() => openData?.(data[barGroupIndex])}
                    >
                      <AnimatePresence>
                        {barGroup.bars.map((bar, barIndex) => {
                          const index = barGroupIndex * keys.length + barIndex;

                          return (
                            <MotionBar
                              key={`bar-group-${barGroupIndex}-${barIndex}`}
                              x={bar.x}
                              y={bar.y}
                              yMax={yMax}
                              index={index}
                              color={bar.color}
                              className={showPlaceholder ? `animate-pulse` : ``}
                              width={bar.width}
                              height={Math.max(bar.height, 2)}
                              radius={16}
                            />
                          );
                        })}
                      </AnimatePresence>
                      {showPlaceholder
                        ? null
                        : barGroup.bars.map((bar) => (
                            <Text
                              key={`bar-group-${barGroup.index}-${barGroup.x0}-${bar.key}-b`}
                              x={bar.x + bar.width / 2}
                              y={bar.y}
                              className={
                                'fill-gray-500 stroke-white stroke-2 text-xs font-sans font-medium'
                              }
                              paintOrder={'stroke'}
                              dy={'-.5em'}
                              width={bar.width}
                              textAnchor='middle'
                            >
                              {getFieldLabel(bar.key, bar.value, modelFields, adsAccount?.currency)}
                            </Text>
                          ))}
                    </Group>
                  );
                })
              }
            </AdvancedBarGroup>
          </Group>
        </svg>
      </div>
      <BarGroupTooltip
        colorScale={colorScale}
        isOpen={tooltipOpen}
        includeThumbnail={includeThumbnail}
        tooltipData={tooltipData}
        position={{ x: tooltipLeft, y: tooltipTop }}
        modelFields={modelFields}
        adsAccountId={adsAccount.adsAccountId}
      />
    </>
  );
};
