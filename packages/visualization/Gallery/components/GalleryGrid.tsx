import { FC } from 'react';
import { classNames } from '#/packages/ui';
import { ChartSize } from '../../common/types';
import { useGalleryContext } from '../hooks/useGalleryContext';
import { GalleryGridProps } from '../types';

export const GalleryGrid: FC<GalleryGridProps> = ({ className, itemsPerRow, children, ref }) => {
  const { size } = useGalleryContext();

  return (
    <div
      className={classNames(
        className,
        'max-w-full grid',
        size === ChartSize.XS
          ? 'max-h-full overflow-hidden gap-1'
          : 'gap-4 py-4 max-sm:!grid-cols-1'
      )}
      style={{
        gridTemplateColumns: `repeat(${itemsPerRow}, minmax(0, 1fr))`
      }}
      ref={ref}
    >
      {children}
    </div>
  );
};
