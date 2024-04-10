import Link, { LinkProps } from 'next/link';
import React from 'react';
import { LogoImg, LogoImgProps } from '#/src/components/Page/Logo/LogoImg';

interface LinkLogoProps extends Pick<LogoImgProps, 'width' | 'isDark'>, Omit<LinkProps, 'href'> {
  href?: string;
}

export const LinkLogo: React.FC<LinkLogoProps> = (props) => {
  const { width, isDark, href = '/', ...rest } = props;

  return (
    <Link {...rest} href={href}>
      <LogoImg width={width} isDark={isDark} />
    </Link>
  );
};
