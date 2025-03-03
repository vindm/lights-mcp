import { AnimatePresence, motion } from 'framer-motion';
import React, { memo, useMemo } from 'react';
import { Bar } from '#/src/components/visualizations/BarChart/series/types';
import { STACK_BAR_SEPARATOR } from '#/src/components/visualizations/Chart/scale/scaleSeries';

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

export const StackedBarsGradient: React.FC<
  React.ComponentProps<'linearGradient'> & {
    id: string;
    bars: Bar[];
    focused?: boolean;
    selected?: boolean;
    hasSelected?: boolean;
  }
> = memo((props) => {
  const { id, bars, focused, selected, hasSelected, ...rest } = props;
  const height = bars.reduce((acc, bar) => acc + bar.height, 0);

  const offsets = useMemo(
    () =>
      bars.map((bar, i) => {
        const withSeparator = i !== 0 && bars.length > 1;

        const start = (bar.y / height) * 100;
        const startWithSeparator =
          ((bar.y + (withSeparator ? STACK_BAR_SEPARATOR : 0)) / height) * 100;
        const end = ((bar.y + bar.height) / height) * 100;
        return {
          start,
          startWithSeparator,
          end,
          withSeparator
        };
      }),
    [bars, height]
  );

  return (
    <motion.linearGradient id={`${id}-stack-gradient`} {...rest} {...gradientProps}>
      <AnimatePresence>
        {bars.map((bar, barIndex) => {
          const color = bar.color || 'loader';

          const stopColor = `var(--color-${color})`;
          const stopOpacity = hasSelected ? (focused ? 1 : selected ? 1 : 0.9) : 1;
          const duration = 0.5;
          const opacityDuration = 0.5;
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
});
