import React, { DetailedHTMLProps } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Icon, classNames } from '#/packages/ui';
import { UiSize } from '#/packages/ui/src/types';
import { Thumbnail, ThumbnailProps } from '#/src/components/Thumbnail';

interface AdAccountThumbnail
  extends DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  src: string;
  size?: UiSize;
}

export const ChartThumbnail: React.FC<
  AdAccountThumbnail & ThumbnailProps & { breakdown: Breakdown }
> = ({ breakdown, loading, size, galleryCardsOrientation, fill, Loader, lowSrc, ...rest }) => {
  return [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME, Breakdown.PLATFORM].includes(
    breakdown
  ) ? (
    <AdAccountThumbnail {...rest} size={size} />
  ) : (
    <Thumbnail
      {...rest}
      Loader={Loader}
      fill={fill}
      lowSrc={lowSrc}
      galleryCardsOrientation={galleryCardsOrientation}
      loading={loading}
    />
  );
};

const AdAccountThumbnail: React.FC<AdAccountThumbnail> = ({
  src,
  size = 'lg',
  className,
  ...rest
}) => (
  <div
    {...rest}
    className={classNames(
      'flex justify-center items-center bg-gray-100/50 cursor-pointer rounded',
      className
    )}
  >
    <Icon icon={src} size={size} />
  </div>
);
