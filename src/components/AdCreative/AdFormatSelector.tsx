import React from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';
import { classNames } from '#/packages/ui';
import FacebookImg from '#/src/assets/platforms/meta.svg';
import MenuFilter from '#/src/components/filters/MenuFilter';
import { AdFormat } from '#/src/components/AdCreative/enums';

export const AdFormatSelector: React.FC<{
  format: AdFormat;
  setFormat: (format: AdFormat) => void;
}> = (props) => {
  const { format, setFormat } = props;

  return (
    <MenuFilter
      value={format}
      options={[
        { imgSrc: FacebookImg.src, label: 'Feed', value: AdFormat.META_FEED },
        {
          imgSrc: (props) => (
            <PhotoIcon {...props} className={classNames(props.className, 'text-gray-500')} />
          ),
          label: 'Creative',
          value: AdFormat.CREATIVE
        }
      ]}
      onChange={(format) => {
        setFormat(format as AdFormat);
      }}
    />
  );
};
