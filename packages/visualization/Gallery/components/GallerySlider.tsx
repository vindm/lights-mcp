import { FC } from 'react';
import { classNames } from '#/packages/ui';
import { GallerySliderProps } from '../types';

export const GallerySlider: FC<GallerySliderProps> = ({ className, children, ref }) => {
  return (
    <div className={classNames(className, 'max-w-full h-full')} ref={ref}>
      <div className='h-full max-w-full overflow-auto snap-x scrollbar scroll-px-4 pt-4 flex gap-2 md:gap-4 [&>div]:shrink-0 [&>div]:snap-always [&>div]:snap-start '>
        {children}
      </div>
    </div>
  );
};
