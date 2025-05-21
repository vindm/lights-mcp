import { PhotoIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';
import { Select, SelectOption, SelectProps, classNames } from '#/packages/ui';
import { AdCreativeFormat } from './AdCreativePreview';

export const AdCreativeFormatSelector: React.FC<{
  format: Platform | AdCreativeFormat;
  setFormat: (format: Platform | AdCreativeFormat) => void;
  platform?: Platform;
}> = (props) => {
  const { format, setFormat, platform } = props;
  const platformData = platform ? PLATFORM_DECL[platform] : undefined;

  const defaultOption = platformData
    ? {
        label: `${platformData?.alternativeName || platformData?.name} Feed`,
        imgSrc: platformData?.logo,
        value: platform
      }
    : undefined;

  const options: SelectProps['options'] = [
    defaultOption,
    {
      imgSrc: (props) => (
        <PhotoIcon {...props} className={classNames(props.className, 'text-gray-500')} />
      ),
      label: 'Creative',
      value: AdCreativeFormat.CREATIVE
    }
  ].filter(Boolean) as SelectOption[];

  return (
    <Select
      color={'white'}
      weight={'ghost'}
      value={format}
      options={options}
      onChange={(format) => {
        setFormat(format as Platform | AdCreativeFormat);
      }}
    />
  );
};
