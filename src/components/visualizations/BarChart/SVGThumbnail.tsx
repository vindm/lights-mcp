import React, { memo, useState } from 'react';
import { classNames } from '#/packages/ui';

export const SVGThumbnail = memo(
  (
    props: Partial<React.SVGProps<SVGImageElement>> & {
      x: number;
      y: number;
      size: number;
      imageSize: number;
      color: string;
      width: number;
      loading?: boolean;
    }
  ) => {
    const {
      size,
      imageSize = size,
      color,
      width,
      onClick,
      loading: initialLoading,
      ...rest
    } = props;

    const [failed, setFailed] = useState(!props.href && !initialLoading);
    const [loading, setLoading] = useState(Boolean(props.href) || initialLoading);
    const [hoverState, setHoverState] = useState(false);

    const x = (props.x || 0) - size / 2;
    const y = props.y || 0;

    const imageX = x + (size - imageSize) / 2;
    const imageY = y + (size - imageSize) / 2;

    return (
      <g
        className={classNames(
          ' text-gray-500 truncate max-w-full transition',
          {
            'opacity-80': hoverState
          },
          onClick ? 'cursor-zoom-in' : ''
        )}
        data-testid='svg-thumbnail'
        onMouseEnter={() => setHoverState(true)}
        onMouseLeave={() => setHoverState(false)}
        pointerEvents={'all'}
        onClick={onClick}
        width={width}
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
          className={loading ? 'fill-loader animate-pulse' : 'fill-gray-100/50'}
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
            x={imageX}
            y={imageY}
            width={imageSize}
            height={imageSize}
            preserveAspectRatio='xMidYMid slice'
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
);

export const SVGLabel = memo((props) => {
  const { title, className, loading, updating, width = 0, textAnchor = 'middle', ...rest } = props;

  return !title || loading ? (
    <rect
      {...rest}
      width={width}
      height={8}
      rx='4'
      ry='4'
      className={classNames(className, 'fill-loader animate-pulse')}
      x={(rest.x || 0) - width / 2}
      y={(rest.y || 0) - 8}
    />
  ) : (
    <text
      data-title={title}
      className={classNames(
        'text-xs leading-4 font-sans',
        className,
        rest.onClick ? 'cursor-pointer' : '',
        updating ? 'opacity-0' : ''
      )}
      textAnchor={textAnchor}
      {...rest}
      width={width}
    >
      {title}
    </text>
  );
});

export function textEllipsis(el: SVGTextElement, text: string, width: number): string {
  let maxIter = 100;

  if (typeof el.getSubStringLength !== 'undefined') {
    let len = text.length;
    while (el.getSubStringLength(0, len--) > width) {
      text = text.slice(0, len - 3);
      el.textContent = text + '...';

      if (maxIter-- < 0) {
        break;
      }
    }
  } else if (typeof el.getComputedTextLength !== 'undefined') {
    while (el.getComputedTextLength() > width) {
      text = text.slice(0, -3);
      el.textContent = text + '...';

      if (maxIter-- < 0) {
        break;
      }
    }
  } else {
    // the last fallback
    while (el.getBBox().width > width) {
      text = text.slice(0, -3);
      // we need to update the textContent to update the boundary width
      el.textContent = text + '...';

      if (maxIter-- < 0) {
        break;
      }
    }
  }

  return text;
}
