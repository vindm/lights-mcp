import React, { DetailedHTMLProps, useContext } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { Icon, classNames } from '#/packages/ui';
import { UiSize } from '#/packages/ui/src/types';
import { Thumbnail, ThumbnailProps } from '#/src/components/Thumbnail';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { CustomDimension } from '#/src/types/CustomDimension';

interface AdAccountThumbnail
  extends DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  src: string;
  size?: UiSize;
}

export const ChartThumbnail: React.FC<
  AdAccountThumbnail & ThumbnailProps & { breakdowns: (Breakdown | CustomDimension)[] }
> = ({
  loading,
  size,
  galleryCardsOrientation,
  fill,
  Loader,
  lowSrc,
  breakdowns: initialBreakdowns,
  ...rest
}) => {
  const { breakdowns: contextBreakdowns } = useContext(ChartContext);

  const breakdowns = initialBreakdowns || contextBreakdowns;
  const brekdownNames = getBreakdownsPropertyNames(breakdowns);

  return brekdownNames?.every((breakdown) =>
    [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME, Breakdown.PLATFORM].includes(breakdown)
  ) ? (
    <AdAccountThumbnail {...rest} size={size} />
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
