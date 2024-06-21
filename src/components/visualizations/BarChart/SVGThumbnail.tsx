import React, { useEffect, useRef, useState } from 'react';
import { classNames } from '#/packages/ui';

export function SVGThumbnail(
  props: Partial<React.SVGProps<SVGImageElement>> & {
    x: number;
    y: number;
    size: number;
    color: string;
    xBandwidth: number;
    loading?: boolean;
  }
) {
  const { size, color, xBandwidth, onClick, loading: initialLoading, ...rest } = props;

  const [failed, setFailed] = useState(!props.href && !initialLoading);
  const [loading, setLoading] = useState(Boolean(props.href) || initialLoading);
  const [hoverState, setHoverState] = useState(false);

  const x = props.x - size / 2;
  const y = props.y - 6;

  return (
    <g
      className={classNames('cursor-zoom-in text-gray-500 truncate max-w-full transition', {
        'opacity-80': hoverState
      })}
      onMouseEnter={() => setHoverState(true)}
      onMouseLeave={() => setHoverState(false)}
      pointerEvents={'bounding-box'}
      onClick={onClick}
      width={xBandwidth}
    >
      <rect
        x={x - 2}
        y={y - 2}
        width={size + 4}
        height={size + 4}
        rx='4'
        ry='4'
        className={classNames(`imageBorder stroke-2 stroke-${color} fill-transparent`)}
      />
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        rx='4'
        ry='4'
        className={classNames(loading ? 'fill-loader animate-pulse' : 'fill-gray-100/50')}
      />
      {failed ? (
        <svg
          x={x - 2.25 + size / 2 - 19.5 / 2}
          y={y - 2.25 - 2 + size / 2 - 15 / 2}
          width={24}
          height={24}
          stroke='currentColor'
          fill='none'
        >
          <path
            strokeLinecap={'round'}
            strokeLinejoin={'round'}
            d='M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z'
          />
        </svg>
      ) : (
        <image
          {...rest}
          x={x}
          y={y}
          width={size}
          height={size}
          onLoad={() => {
            setLoading(false);
          }}
          onError={() => {
            setFailed(true);
          }}
        />
      )}
    </g>
  );
}

export const SVGLabel = (props) => {
  const { title, className, loading, ...rest } = props;

  const width = title ? rest.width * 0.85 : rest.width * 0.65;

  const ref = useRef<SVGTextElement>(null);

  const [ready, setReady] = useState<boolean>(false);

  useEffect(() => {
    if (ref.current && title) {
      textEllipsis(ref.current, title, width);
      setReady(true);
    }

    return () => setReady(false);
  }, [ref.current, title, width]);

  return !title || loading ? (
    <rect
      {...rest}
      height={16}
      width={width}
      rx='4'
      ry='4'
      className={'fill-loader animate-pulse'}
      x={rest.x - width / 2}
      y={rest.y - 10.5}
    />
  ) : (
    <text
      ref={ref}
      textAnchor={'middle'}
      className={classNames(
        'text-xs leading-4 font-medium font-sans  cursor-pointer',
        className,
        ready ? '' : 'opacity-0'
      )}
      {...rest}
      height={16}
    >
      {title}
    </text>
  );
};

function textEllipsis(el: SVGTextElement, text: string, width: number): string {
  const truncated = text;

  if (typeof el.getSubStringLength !== 'undefined') {
    let len = text.length;
    while (el.getSubStringLength(0, len--) > width) {
      el.textContent = text.slice(0, len - 3) + '...';
    }
  } else if (typeof el.getComputedTextLength !== 'undefined') {
    while (el.getComputedTextLength() > width) {
      text = text.slice(0, -3);
      el.textContent = text + '...';
    }
  } else {
    // the last fallback
    while (el.getBBox().width > width) {
      text = text.slice(0, -3);
      // we need to update the textContent to update the boundary width
      el.textContent = text + '...';
    }
  }

  return truncated;
}
