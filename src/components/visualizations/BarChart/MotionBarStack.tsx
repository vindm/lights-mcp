import { Group } from '@visx/group';
import { motion } from 'framer-motion';
import React from 'react';
import { GroupProps } from 'react-aria-components';
import { classNames, useWhyDidYouUpdate } from '#/packages/ui';
import { MotionBar } from '#/src/components/visualizations/BarChart/MotionBar';
import { MotionBarClipPath } from '#/src/components/visualizations/BarChart/MotionBarClipPath';
import { Bar } from '#/src/components/visualizations/BarChart/series/types';
import { drawBar } from '#/src/components/visualizations/BarChart/utils';

interface MotionBarStackProps {
  id: string;
  index: number;
  yMax: number;
  x: number;
  y: number;
  offset: number;
  label?: string | number;
  loading?: boolean;
  bars: Bar[];
  className?: string;
  focusedXAxisKey?: string;
  focused?: boolean;
  selected?: boolean;
}

export const MotionBarStack: React.FC<MotionBarStackProps> = React.memo((props) => {
  const {
    id,
    index,
    yMax,
    x,
    y,
    offset,
    bars,
    loading,
    focused,
    focusedXAxisKey,
    selected,
    ...rest
  } = props;

  const height = bars.reduce((acc, bar) => acc + bar.height, 0);

  console.log({
    x: x + offset,
    y: y,
    width: bars[0].width - offset * 2,
    height: height,
    radius: bars[0].width / 3
  });

  return (
    <g {...rest} className={'bar-stack-wrapper'}>
      <defs>
        {/*<MotionBarClipPath*/}
        {/*  key={`${id}-section-clip-path`}*/}
        {/*  id={`clipPath${id}`}*/}
        {/*  x={x + offset}*/}
        {/*  y={y}*/}
        {/*  width={bars[0].width - offset * 2}*/}
        {/*  height={height}*/}
        {/*  radius={bars[0].width / 3}*/}
        {/*/>*/}
        {/*<linearGradient id={`${id}-stack-gradient`} x1='0' y1='0' x2='0' y2='1'>*/}
        {/*  {bars.map((bar, barIndex) => {*/}
        {/*    const withSeparator = index !== 0 && bars.length > 1;*/}

        {/*    return (*/}
        {/*      <React.Fragment key={bar.key}>*/}
        {/*        {withSeparator ? (*/}
        {/*          <stop*/}
        {/*            offset={`${(bar.y / height) * 100}%`}*/}
        {/*            style={{ stopColor: `white`, stopOpacity: 1 }}*/}
        {/*          />*/}
        {/*        ) : null}*/}
        {/*        {withSeparator ? (*/}
        {/*          <stop*/}
        {/*            offset={`${((bar.y + 1) / height) * 100}%`}*/}
        {/*            style={{ stopColor: `white`, stopOpacity: 1 }}*/}
        {/*          />*/}
        {/*        ) : null}*/}

        {/*        <stop*/}
        {/*          offset={`${((bar.y + (withSeparator ? 1 : 0)) / height) * 100}%`}*/}
        {/*          style={{*/}
        {/*            stopColor: `var(--color-${bar.color || 'loader'})`,*/}
        {/*            stopOpacity: 1*/}
        {/*          }}*/}
        {/*        />*/}
        {/*        <stop*/}
        {/*          offset={`${((bar.y + bar.height) / height) * 100}%`}*/}
        {/*          style={{*/}
        {/*            stopColor: `var(--color-${bar.color || 'loader'})`,*/}
        {/*            stopOpacity: 1*/}
        {/*          }}*/}
        {/*        />*/}
        {/*      </React.Fragment>*/}
        {/*    );*/}
        {/*  })}*/}
        {/*</linearGradient>*/}
      </defs>
      {/*<g clipPath={`url(#clipPath${id})`}>*/}
      {/*  {bars.map((bar, barIndex) => {*/}
      {/*    const isBarFocused = focusedXAxisKey === bar.key;*/}

      {/*    return (*/}
      {/*      <BarStackBar*/}
      {/*        key={`${id}-${bar.index}-section-group`}*/}
      {/*        id={id}*/}
      {/*        color={bar.color}*/}
      {/*        index={(index + 1) * bars.length + (barIndex + 1)}*/}
      {/*        x={x + offset}*/}
      {/*        y={bar.y + y + (barIndex === 0 ? 0 : 1)}*/}
      {/*        width={bar.width - offset * 2}*/}
      {/*        height={bar.height - (barIndex === 0 ? 0 : 1)}*/}
      {/*        yMax={yMax}*/}
      {/*        className={classNames(*/}
      {/*          'transition-opacity',*/}
      {/*          focused ? '[&>:first-child]:stroke-black/20' : '',*/}
      {/*          loading*/}
      {/*            ? `animate-pulse`*/}
      {/*            : isBarFocused && selected*/}
      {/*              ? 'duration-100 delay-100'*/}
      {/*              : 'duration-300 delay-300',*/}
      {/*          loading || !focusedXAxisKey || isBarFocused*/}
      {/*            ? 'opacity-100'*/}
      {/*            : selected*/}
      {/*              ? 'opacity-80'*/}
      {/*              : 'opacity-30'*/}
      {/*        )}*/}
      {/*      />*/}
      {/*    );*/}
      {/*  })}*/}
      {/*</g>*/}
      <motion.path
        initial={false}
        animate={{
          d: drawBar({
            x: x + offset,
            y: y,
            width: bars[0].width - offset * 2,
            height: height,
            radius: bars[0].width / 3
          })
        }}
        // animate={{
        //   d: drawBar({
        //     x: x + offset,
        //     y: y,
        //     width: bars[0].width - offset * 2,
        //     height: height,
        //     radius: bars[0].width / 3
        //   })
        // }}
        className={loading ? 'animate-pulse' : ''}
        fill={'black'}
      />
      {/*<BarStackTriggers*/}
      {/*  id={id}*/}
      {/*  bars={bars}*/}
      {/*  y={y}*/}
      {/*  focused={focused}*/}
      {/*  selected={selected}*/}
      {/*  focusedXAxisKey={focusedXAxisKey}*/}
      {/*/>*/}
    </g>
  );
});

const BarStackTriggers: React.FC<{
  id: string;
  bars: Bar[];
  y: number;
}> = React.memo((props) => {
  const { id, bars, y, focused, selected, focusedXAxisKey } = props;

  return (
    <g>
      {bars.map((bar) => (
        <rect
          key={`${id}-${bar.index}-section-group-trigger`}
          data-group-key={bar.key}
          className={classNames(
            'bar-trigger fill-white transition-opacity',
            bar.key === focusedXAxisKey && selected
              ? 'duration-100 delay-100'
              : 'duration-300 delay-300',
            !focusedXAxisKey || bar.key === focusedXAxisKey
              ? 'opacity-0'
              : selected
                ? 'opacity-20'
                : 'opacity-70'
          )}
          fill={'none'}
          x={bar.x}
          y={bar.y + y}
          width={bar.width}
          height={bar.height}
          pointerEvents={'bounding-box'}
        />
      ))}
    </g>
  );
});

const BarStackBar: React.FC<
  GroupProps & {
    id: string;
    color: Bar['color'];
    index: number;
    x: number;
    y: number;
    width: number;
    height: number;
    yMax: number;
  }
> = React.memo((props) => {
  const { id, index, color, x, y, width, height, yMax, ...rest } = props;

  return (
    <Group pointerEvents={'none'} {...rest}>
      <MotionBar
        index={index}
        x={x}
        y={y}
        width={width}
        height={height}
        yMax={yMax}
        color={color}
      />
    </Group>
  );
});
