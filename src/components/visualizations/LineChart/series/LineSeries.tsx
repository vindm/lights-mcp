import { curveCatmullRom } from '@visx/curve';
import { Group } from '@visx/group';
import { Circle } from '@visx/shape';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { MotionLinePath } from '#/src/components/visualizations/LineChart/MotionPath';
import { SeriesConfig } from '#/src/components/visualizations/LineChart/types';
import { placeholderColorScale } from '#/src/components/visualizations/utils';

export const LineSeries: React.FC<
  SeriesConfig & {
    focusedKey?: string | null;
    focusedXValue?: string | null;
    colorScale(key: string): string;
  }
> = (props) => {
  const { series, ancestors, scales, focusedKey, focusedXValue, colorScale } = props;

  return (
    <AnimatePresence>
      {series.map((s, i) => {
        const focused = s.key === focusedKey;
        const highlighted = !focusedKey || focused;
        const color = highlighted ? colorScale(s.key) : placeholderColorScale();

        console.log('render', s, color);

        return (
          <Group key={i} id={s.key}>
            <MotionLinePath
              curve={curveCatmullRom}
              strokeWidth={focused ? 4 : 2}
              data={s}
              color={color}
              x={scales.x}
              y={scales.y}
            />
            {/*{s.map((point, pointIndex) => {*/}
            {/*  const selected = focused && ancestors.x(point) === focusedXValue;*/}
            {/*  const radius = selected ? 6 : 0;*/}

            {/*  return selected ? (*/}
            {/*    <Circle*/}
            {/*      key={`point-${pointIndex}`}*/}
            {/*      cx={scales.x(point)}*/}
            {/*      cy={scales.y(point)}*/}
            {/*      r={radius}*/}
            {/*      className={classNames(*/}
            {/*        `dot transition-all`,*/}
            {/*        `stroke-[3px] stroke-${color}`,*/}
            {/*        selected ? 'fill-white' : `fill-${color}`*/}
            {/*      )}*/}
            {/*    />*/}
            {/*  ) : null;*/}
            {/*})}*/}
          </Group>
        );
      })}
    </AnimatePresence>
  );
};
