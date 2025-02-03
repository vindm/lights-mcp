import { AnimatePresence, SVGMotionProps, motion } from 'framer-motion';
import React, { useContext } from 'react';
import { Bar } from '#/src/components/visualizations/BarChart/series/types';
import { drawBar } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { STACK_BAR_SEPARATOR } from '#/src/components/visualizations/Chart/scale/scaleSeries';

interface StackedBarsProps extends React.ComponentProps<'g'> {
  id: string;
  index: number;
  x: number;
  y: number;
  offset: number;
  label?: string | number;
  loading?: boolean;
  bars: Bar[];
  className?: string;
  selected?: boolean;
}

const parse = (x) => Number(x.toFixed(2));

export const StackedBars: React.FC<StackedBarsProps> = React.memo((props) => {
  const {
    id,
    x,
    y,
    offset,
    bars,
    loading,
    focused,
    selected,
    hasSelected,
    stackKey,
    dashed,
    ...rest
  } = props;

  const { disableScales } = useContext(ChartContext);

  return (
    <motion.g
      {...rest}
      pointerEvents={'all'}
      initial={'hidden'}
      animate={'visible'}
      className={'group/stacked-bar-group'}
    >
      <defs>
        <StackedBarsGradient
          id={id}
          bars={bars}
          selected={selected}
          hasSelected={hasSelected}
          focused={focused}
        />
      </defs>
      <StackedBarsPath
        id={id}
        x={x}
        y={y}
        bars={bars}
        offset={offset}
        fill={`url(#${id}-stack-gradient)`}
        className={
          loading
            ? 'animate-pulse'
            : 'group-hover/stacked-bar-group:stroke-black/50 group-hover/stacked-bar-group:stroke-1'
        }
        style={
          dashed
            ? {
                maskImage: 'repeating-linear-gradient(-45deg,black 0 2px,transparent 3px 5px)'
              }
            : null
        }
      />
      {disableScales ? null : <StackedBarsTriggers id={id} bars={bars} top={y} />}
    </motion.g>
  );
});

export const StackedBarsPath: React.FC<
  SVGMotionProps<SVGPathElement> & {
    bars: Bar[];
    x: number;
    y: number;
    offset?: number;
  }
> = React.memo((props) => {
  const { id, x, y, offset = 0, bars, fill, ...rest } = props;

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

  const variants = {
    hidden: { d: initialDraw, fill },
    visible: { d: finalDraw, fill }
  };

  return (
    <motion.path
      key={id + 'path'}
      initial={'hidden'}
      animate={'visible'}
      exit={'hidden'}
      variants={variants}
      transition={{ duration: 0.3 }}
      {...rest}
    />
  );
});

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
    focused?: boolean;
    selected?: boolean;
    hasSelected?: boolean;
  }
> = (props) => {
  const { id, bars, focused, selected, hasSelected, ...rest } = props;
  const height = bars.reduce((acc, bar) => acc + bar.height, 0);

  const offsets = bars.map((bar) => {
    const withSeparator = bars.indexOf(bar) !== 0 && bars.length > 1;

    const start = (bar.y / height) * 100;
    const startWithSeparator = ((bar.y + (withSeparator ? STACK_BAR_SEPARATOR : 0)) / height) * 100;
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

          const stopColor = `var(--color-${color})`;
          const stopOpacity = hasSelected ? (focused ? 1 : selected ? 1 : 0.9) : 1;
          const duration = 0.5;
          const opacityDuration = 0;
          const opacityDelay = 0;

          const barOffset = offsets[barIndex];

          const draw = (start, color = stopColor) => ({
            visible: () => ({
              stopColor: color,
              stopOpacity,
              offset: `${start}%`,
              transition: {
                delay,
                duration,
                type: 'spring',
                bounce: 0,
                opacity: { duration: opacityDuration, delay: opacityDelay },
                stopOpacity: { duration: opacityDuration, delay: opacityDelay },
                stopColor: { duration: opacityDuration, delay: opacityDelay }
              }
            }),
            hidden: () => ({
              stopColor: color,
              stopOpacity,
              offset: `${start + 20}%`
            })
          });

          const delay = 0;

          return (
            <React.Fragment key={bar.index}>
              {barOffset.withSeparator ? (
                <motion.stop
                  variants={draw(barOffset.start, 'white')}
                  initial={'visible'}
                  animate={'visible'}
                />
              ) : null}
              {barOffset.withSeparator ? (
                <motion.stop
                  variants={draw(barOffset.startWithSeparator, 'white')}
                  initial={'visible'}
                  animate={'visible'}
                />
              ) : null}

              <motion.stop
                variants={draw(barOffset.startWithSeparator)}
                initial={'visible'}
                animate={'visible'}
                exit={'hidden'}
              />
              <motion.stop
                variants={draw(barOffset.end)}
                initial={'visible'}
                animate={'visible'}
                exit={'hidden'}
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
          pointerEvents={'all'}
          fill={'none'}
          x={bar.x}
          y={bar.y + top}
          width={bar.width}
          height={bar.height}
        />
      ))}
    </g>
  );
});
