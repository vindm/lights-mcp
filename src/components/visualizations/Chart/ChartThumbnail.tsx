import React, { DetailedHTMLProps, useContext } from 'react';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { Icon, classNames } from '#/packages/ui';
import { UiSize } from '#/packages/ui/src/types';
import { Thumbnail, ThumbnailProps } from '#/src/components/Thumbnail';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';

interface AdAccountThumbnailProps
  extends DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  src: string;
  size?: UiSize;
  thumbnailSize?: UiSize;
}

export const ChartThumbnail: React.FC<
  AdAccountThumbnailProps & ThumbnailProps & { breakdowns?: (Breakdown | CustomDimension)[] }
> = ({
  loading,
  size,
  galleryCardsOrientation,
  fill,
  Loader,
  lowSrc,
  breakdowns: initialBreakdowns,
  thumbnailSize,
  ...rest
}) => {
  const { breakdowns: contextBreakdowns } = useContext(ChartContext);

  const breakdowns = initialBreakdowns || contextBreakdowns;
  const brekdownNames = getBreakdownsPropertyNames(breakdowns);

  return brekdownNames?.every((breakdown) =>
    [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME, Breakdown.PLATFORM].includes(breakdown)
  ) ? (
    <AdAccountThumbnail {...rest} thumbnailSize={thumbnailSize} size={size} />
  ) : (
    <Thumbnail
      {...rest}
      data-testid={'ad-thumbnail'}
      Loader={Loader}
      fill={fill}
      lowSrc={lowSrc}
      galleryCardsOrientation={galleryCardsOrientation}
      loading={loading}
    />
  );
};

const AdAccountThumbnail: React.FC<AdAccountThumbnailProps> = ({
  src,
  size = 'lg',
  className,
  thumbnailSize,
  ...rest
}) => (
  <div
    {...rest}
    className={classNames(
      'flex justify-center items-center bg-gray-100/50 cursor-pointer rounded',
      thumbnailSize === 'xs' && 'bg-transparent',
      className
    )}
  >
    <Icon icon={src} size={size} />
  </div>
);
