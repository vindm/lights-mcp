import { line } from '@visx/shape';
import { LinePathProps } from '@visx/shape/lib/shapes/LinePath';
import { AddSVGProps } from '@visx/shape/lib/types';
import debounce from 'lodash/debounce';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { animated, useSpring } from 'react-spring';
import { classNames } from '#/packages/ui';

export function LinePath<Datum>({
  children,
  data = [],
  x,
  y,
  color,
  fill = 'transparent',
  stroke = 'transparent',
  strokeWidth,
  className,
  curve,
  innerRef,
  defined = () => true,
  ...restProps
}: AddSVGProps<LinePathProps<Datum>, SVGPathElement>) {
  const path = line<Datum>({ x, y, defined, curve });
  const dataPath = path(data);
  const lineRef = useRef<SVGPathElement>(null);
  const [lineLength, setLineLength] = useState<number>(0);
  const effectDependency = lineRef.current;
  useEffect(() => {
    if (lineRef.current) {
      setLineLength(lineRef.current.getTotalLength());
    }
  }, [effectDependency]);
  //if (children) return <>{children({ path })}</>;
  const previousD = useRef<string | null>('');
  // updating d in quick succession will ruin the animation because startD === endD.
  // debounce it slightly
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const setPreviousD = useCallback(
    debounce((dValue: string | null) => {
      previousD.current = dValue;
    }, 50),
    [] // create once
  );

  // react-spring cannot interpolate paths which have a differing number of points
  // flubber is the "best" at interpolating but assumes closed paths
  // d3-interpolate-path is better at interpolating extra/fewer points so we use that
  const [canStart, setStart] = useState(false);
  useEffect(() => {
    if (previousD.current != dataPath) {
      setPreviousD(dataPath);
      setStart(true);
    }
  }, [dataPath]);

  const { frame } = useSpring({
    from: { frame: 1 },
    to: { frame: canStart ? 0 : 1 }
  });

  return (
    <g>
      <path
        d={dataPath}
        key={dataPath}
        ref={lineRef}
        strokeWidth={strokeWidth}
        strokeOpacity={0.8}
        strokeLinecap='round'
        fill='none'
      />
      {lineLength && (
        <animated.path
          ref={innerRef}
          key={dataPath + ':drawing'}
          d={dataPath}
          className={classNames(`visx-linepath transition-all stroke-${color}`, className)}
          strokeWidth={strokeWidth}
          strokeOpacity={0.8}
          strokeDashoffset={frame.to((v) => v * lineLength)}
          strokeDasharray={lineLength}
          fill='none'
          // without this a datum surrounded by nulls will not be visible
          // https://github.com/d3/d3-shape#line_defined
          strokeLinecap='round'
          {...restProps}
        />
      )}
    </g>
  );
}
