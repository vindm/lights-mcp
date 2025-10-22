import { DetailedHTMLProps } from 'react';
import { Icon, classNames } from '#/packages/ui';
import { UiSize } from '#/packages/ui/src/types';

interface AdAccountThumbnailProps
  extends DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  size?: UiSize;
  thumbnailSize?: UiSize;
  lowSrc: string;
}

export const AdAccountThumbnail: React.FC<AdAccountThumbnailProps> = ({
  lowSrc,
  size = 'lg',
  className,
  thumbnailSize,
  ...rest
}) => {
  return (
    <div
      {...rest}
      className={classNames(
        'flex justify-center items-center bg-gray-100/50 cursor-pointer rounded aspect-video',
        thumbnailSize === 'xs' && 'bg-transparent',
        className
      )}
    >
      <Icon icon={lowSrc} size={size} />
    </div>
  );
};
