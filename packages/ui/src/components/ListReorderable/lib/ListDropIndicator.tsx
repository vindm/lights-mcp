import { useEffect, useRef } from 'react';

type ListDropIndicatorProps = {
  dragDirection: 'left' | 'right';
  listRef: React.RefObject<HTMLDivElement | null>;
};

export const ListDropIndicator = ({ dragDirection, listRef }: ListDropIndicatorProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || !listRef?.current) return;
    const gap = Number(getComputedStyle(listRef.current).gap.replace('px', ''));
    ref.current.style[dragDirection] = `-${gap / 2}px`;
  }, [dragDirection, listRef]);

  return (
    <div
      ref={ref}
      className='absolute h-full w-0.25 bg-primary-500'
      aria-hidden='true'
      aria-roledescription='drop indicator'
      role='option'
      data-drop-target='true'
    />
  );
};
