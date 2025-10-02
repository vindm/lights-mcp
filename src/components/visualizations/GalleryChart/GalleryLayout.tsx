import { classNames } from '#/packages/ui';

export const GalleryGrid: React.FC<{
  disableScales?: boolean;
  itemsPerRow: number;
  className?: string;
  children: React.ReactNode;
}> = (props) => {
  const { disableScales, itemsPerRow, ...rest } = props;

  return (
    <div
      {...rest}
      className={classNames(
        rest.className,
        'max-w-full grid',
        disableScales ? 'max-h-full overflow-hidden gap-1' : 'gap-4 py-4 max-sm:!grid-cols-1'
      )}
      style={{
        gridTemplateColumns: `repeat(${itemsPerRow}, minmax(0, 1fr))`
      }}
    >
      {props.children}
    </div>
  );
};

export const GallerySlider: React.FC<{
  disableScales?: boolean;
  itemsPerRow: number;
  className?: string;
  children: React.ReactNode;
}> = (props) => {
  const { disableScales: _, itemsPerRow: __, ...rest } = props;

  return (
    <div {...rest} className={classNames(rest.className, 'max-w-full h-full')}>
      <div className='h-full max-w-full overflow-auto snap-x scrollbar scroll-px-4 flex gap-2 md:gap-4 [&>div]:shrink-0 [&>div]:snap-always [&>div]:snap-start '>
        {props.children}
      </div>
    </div>
  );
};
