import React from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Icon, classNames } from '#/packages/ui';
import { Thumbnail } from '#/src/components/Thumbnail';

export const ChartThumbnail = (props) => {
  const { breakdown, loading, size, ...rest } = props;

  return [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME, Breakdown.PLATFORM].includes(
    breakdown
  ) ? (
    <AdAccountThumbnail {...rest} size={size} />
  ) : (
    <Thumbnail {...rest} loading={loading} />
  );
};

const AdAccountThumbnail = ({ src, size = 'lg', ...props }) => (
  <div
    {...props}
    className={classNames(
      'flex justify-center items-center bg-gray-100/50 cursor-pointer rounded',
      props.className
    )}
  >
    <Icon icon={src} size={size} />
  </div>
);
