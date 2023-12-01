import React, { useState } from 'react';
import classNames from 'classnames';
import { SVGLoader } from '#/src/components/Loader';

export function SVGThumbnail(
  props: Partial<React.SVGProps<SVGImageElement>> & {
    x: number;
    y: number;
    size: number;
    color: string;
    xBandwidth: number;
    title?: string;
  }
) {
  const { size, color, xBandwidth, title, onClick, ...rest } = props;
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hoverState, setHoverState] = useState(false);

  const x = props.x - size / 2;
  const y = props.y - 6;

  console.log(color);

  return (
    <g
      className={classNames('cursor-pointer text-gray-500', { 'opacity-80': hoverState })}
      onMouseEnter={() => setHoverState(true)}
      onMouseLeave={() => setHoverState(false)}
      pointerEvents={'bounding-box'}
      onClick={onClick}
    >
      {failed ? (
        <svg
          x={x - 2.25 + size / 2 - 19.5 / 2}
          y={y - 2.25 - 2 + size / 2 - 15 / 2}
          stroke='currentColor'
          fill='none'
        >
          <path
            stroke-linecap='round'
            stroke-linejoin='round'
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
      <rect
        x={x - 2}
        y={y - 2}
        width={size + 4}
        height={size + 4}
        rx='4'
        ry='4'
        className={classNames(
          `imageBorder stroke-2 stroke-${color}`,
          loading ? 'fill-white' : 'fill-transparent'
        )}
      />
      {loading ? (
        <SVGLoader x={x + size / 2 - 16 / 2} y={y + size / 2 - 16 / 2} width={16} height={16} />
      ) : null}
      {title ? (
        <text
          textAnchor={'middle'}
          className='text-xs'
          x={props.x}
          y={y + 48 + 20}
          width={xBandwidth}
        >
          {title}
        </text>
      ) : null}
    </g>
  );
}
