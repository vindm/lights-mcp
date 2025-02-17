import { SVGMotionProps, motion } from 'framer-motion';
import React, { memo, useMemo } from 'react';
import { Bar } from '#/src/components/visualizations/BarChart/series/types';
import { drawBar } from '#/src/components/visualizations/BarChart/utils';

const parse = (x) => Number(x.toFixed(2));

const barPathTransition = { duration: 0.3 };

export const StackedBarsPath: React.FC<
  SVGMotionProps<SVGPathElement> & {
    bars: Bar[];
    x: number;
    y: number;
    offset?: number;
  }
> = memo((props) => {
  const { id, x, y, offset = 0, bars, fill, ...rest } = props;

  const variants = useMemo(() => {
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

    return {
      hidden: { d: initialDraw, fill },
      visible: { d: finalDraw, fill }
    };
  }, [x, y, offset, bars, fill]);

  return (
    <motion.path
      key={id + 'path'}
      initial={'hidden'}
      animate={'visible'}
      exit={'hidden'}
      variants={variants}
      transition={barPathTransition}
      {...rest}
    />
  );
});
