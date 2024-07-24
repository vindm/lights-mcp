import { AnimatePresence, SVGMotionProps, motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { Bar } from '#/src/components/visualizations/BarChart/series/types';
import { drawBar } from '#/src/components/visualizations/BarChart/utils';

interface MotionBarStackProps extends React.ComponentProps<'g'> {
  id: string;
  index: number;
  x: number;
  y: number;
  offset: number;
  label?: string | number;
  loading?: boolean;
  bars: Bar[];
  className?: string;
  focused?: boolean;
  selected?: boolean;
  hasSelected?: boolean;
  focusedBarKey?: string;
}

const parse = (x) => Number(x.toFixed(2));

export const StackedBars: React.FC<MotionBarStackProps> = React.memo((props) => {
  const {
    id,
    x,
    y,
    offset,
    bars,
    loading,
    selected,
    hasSelected,
    focused,
    focusedBarKey,
    ...rest
  } = props;

  return (
    <g {...rest}>
      <defs>
        <StackedBarsGradient
          id={id}
          bars={bars}
          selected={selected}
          hasSelected={hasSelected}
          isStackFocused={focused}
          focusedBarKey={focusedBarKey}
        />
      </defs>
      <StackedBarsPath
        x={x}
        y={y}
        bars={bars}
        offset={offset}
        fill={`url(#${id}-stack-gradient)`}
        className={loading ? 'animate-pulse' : focused ? 'stroke-black/20' : 'stroke-black/5'}
      />
      <StackedBarsTriggers id={id} bars={bars} top={y} />
    </g>
  );
});

export const StackedBarsPath: React.FC<
  SVGMotionProps<SVGPathElement> & {
    bars: Bar[];
    x: number;
    y: number;
    offset?: number;
  }
> = (props) => {
  const { x, y, offset = 0, bars, ...rest } = props;

  const width = bars[0].width;
  const height = bars.reduce((acc, bar) => acc + bar.height, 0);

  const initialDraw = drawBar({
    x: parse(x + offset),
    y: parse(y + height),
    width: parse(width - offset * 2),
    height: parse(height),
    radius: parse(width / 3)
  });

  const finalDraw = drawBar({
    x: parse(x + offset),
    y: parse(y),
    width: parse(width - offset * 2),
    height: parse(height),
    radius: parse(width / 3)
  });

  return (
    <motion.path
      initial={{ d: initialDraw }}
      animate={{ d: finalDraw }}
      exit={{ d: initialDraw }}
      transition={{ duration: 0.3 }}
      {...rest}
    />
  );
};

const gradientProps = {
  initial: {
    x1: 0,
    y1: 0,
    x2: 0,
    y2: 1
  },
  animate: {
    x1: 0,
    y1: 0,
    x2: 0,
    y2: 1
  }
};
const StackedBarsGradient: React.FC<
  React.ComponentProps<'linearGradient'> & {
    id: string;
    bars: Bar[];
    selected?: boolean;
    hasSelected?: boolean;
    focusedBarKey?: string;
  }
> = (props) => {
  const { id, bars, selected, hasSelected, focusedBarKey, ...rest } = props;
  const height = bars.reduce((acc, bar) => acc + bar.height, 0);

  const offsets = bars.map((bar) => {
    const withSeparator = bars.indexOf(bar) !== 0 && bars.length > 1;

    const start = (bar.y / height) * 100;
    const startWithSeparator = ((bar.y + (withSeparator ? 1 : 0)) / height) * 100;
    const end = ((bar.y + bar.height) / height) * 100;
    return {
      start,
      startWithSeparator,
      end,
      withSeparator
    };
  });

  return (
    <motion.linearGradient id={`${id}-stack-gradient`} {...rest} {...gradientProps}>
      <AnimatePresence>
        {bars.map((bar, barIndex) => {
          const color = bar.color || 'loader';
          const focused = focusedBarKey === bar.key;

          const stopColor = `var(--color-${color})`;
          const stopOpacity =
            !focusedBarKey && !hasSelected ? 1 : selected ? 0.8 : focused ? 0.45 : 0.3;
          const duration = 0.5;
          const opacityDuration = selected ? 0.1 : 0.5;
          const opacityDelay = 0;

          const barOffset = offsets[barIndex];

          return (
            <React.Fragment key={bar.index}>
              {barOffset.withSeparator ? (
                <motion.stop
                  initial={{
                    stopOpacity: 1,
                    stopColor: `white`,
                    offset: `${barOffset.start}%`
                  }}
                  animate={{
                    stopOpacity: 1,
                    stopColor: `white`,
                    offset: `${barOffset.start}%`
                  }}
                  transition={{
                    duration
                  }}
                />
              ) : null}
              {barOffset.withSeparator ? (
                <motion.stop
                  initial={{
                    stopOpacity: 1,
                    stopColor: `white`,
                    offset: `${barOffset.start}%`
                  }}
                  animate={{
                    stopOpacity: 1,
                    stopColor: `white`,
                    offset: `${barOffset.start}%`
                  }}
                  transition={{
                    duration
                  }}
                />
              ) : null}

              <motion.stop
                initial={{
                  stopColor,
                  stopOpacity,
                  offset: `${barOffset.startWithSeparator}%`
                }}
                animate={{
                  stopColor,
                  stopOpacity,
                  offset: `${barOffset.startWithSeparator}%`
                }}
                transition={{
                  duration,
                  stopOpacity: {
                    duration: opacityDuration,
                    delay: opacityDelay,
                    ease: 'easeOut'
                  }
                }}
              />
              <motion.stop
                initial={{
                  stopColor,
                  stopOpacity,
                  offset: `${barOffset.end}%`
                }}
                animate={{
                  stopColor,
                  stopOpacity,
                  offset: `${barOffset.end}%`
                }}
                transition={{
                  duration,
                  stopOpacity: {
                    duration: opacityDuration,
                    delay: opacityDelay,
                    ease: 'easeOut'
                  }
                }}
              />
            </React.Fragment>
          );
        })}
      </AnimatePresence>
    </motion.linearGradient>
  );
};

const StackedBarsTriggers: React.FC<{
  id: string;
  top?: number;
  bars: Bar[];
}> = React.memo((props) => {
  const { id, bars, top = 0 } = props;

  return (
    <g>
      {bars.map((bar) => (
        <rect
          key={`${id}-${bar.index}-section-group-trigger`}
          data-group-key={bar.key}
          className={'bar-trigger'}
          fill={'none'}
          x={bar.x}
          y={bar.y + top}
          width={bar.width}
          height={bar.height}
          pointerEvents={'all'}
        />
      ))}
    </g>
  );
});
