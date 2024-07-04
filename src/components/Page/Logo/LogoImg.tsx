import Image, { ImageProps } from 'next/image';
import React from 'react';
import logoSvg from '#/src/assets/logo.svg';
import logoLightSvg from '#/src/assets/logo_light.svg';

export interface LogoImgProps extends Omit<ImageProps, 'height' | 'src' | 'alt'> {
  height: number;
  isDark?: boolean;
  alt?: string;
}

export const LogoImg: React.FC<LogoImgProps> = (props) => {
  const { height, isDark, alt = 'Your Company', ...rest } = props;
  const Img = isDark ? logoLightSvg : logoSvg;

  return (
    <Image
      {...rest}
      priority
      alt={alt}
      src={Img.src}
      width={Img.width}
      height={Img.height}
      style={{
        width: 'auto',
        height: height
      }}
    />
  );
};
