import React from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';
import { classNames, Select, SelectProps } from '#/packages/ui';
import { AdFormat } from '#/src/components/AdCreative/enums';
import FacebookImg from '#/src/assets/platforms/meta.svg';

export const AdFormatSelector: React.FC<{
  format: AdFormat;
  setFormat: (format: AdFormat) => void;
}> = (props) => {
  const { format, setFormat } = props;

  const options: SelectProps['options'] = [
    { imgSrc: FacebookImg.src, label: 'Feed', value: AdFormat.META_FEED },
    {
      imgSrc: (props) => (
        <PhotoIcon {...props} className={classNames(props.className, 'text-gray-500')} />
      ),
      label: 'Creative',
      value: AdFormat.CREATIVE
    }
  ];

  return (
    <Select
      value={format}
      options={options}
      onChange={(format) => {
        setFormat(format as AdFormat);
      }}
    />
  );
};
