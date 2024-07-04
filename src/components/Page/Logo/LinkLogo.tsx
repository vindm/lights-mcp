import Link, { LinkProps } from 'next/link';
import React from 'react';
import { LogoImg, LogoImgProps } from '#/src/components/Page/Logo/LogoImg';

interface LinkLogoProps extends Pick<LogoImgProps, 'height' | 'isDark'>, Omit<LinkProps, 'href'> {
  href?: string;
}

export const LinkLogo: React.FC<LinkLogoProps> = (props) => {
  const { height, isDark, href = '/', ...rest } = props;

  return (
    <Link {...rest} href={href}>
      <LogoImg height={height} isDark={isDark} />
    </Link>
  );
};
