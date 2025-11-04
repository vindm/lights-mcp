'use client';
import { usePathname } from 'next/navigation';
import React, { RefAttributes, useContext } from 'react';
import { ButtonProps, classNames } from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';

export const MenuItemCounterBadge: React.FC<
  React.ComponentProps<'div'> & {
    count?: number;
  }
> = (props) =>
  props.count && props.count > 0 ? (
    <div
      className={
        'flex items-center justify-center w-5 h-5 border bg-[#EEE2CA] border-[#E6D3B0] rounded-full'
      }
    >
      <span className={'text-[10px] text-black font-medium'}>{Math.min(99, props.count)}</span>
    </div>
  ) : null;

export default function MenuItem(props: {
  name: string;
  href: string;
  icon?: ButtonProps['icon'];
  current?: boolean;
  withFrom?: boolean;
  replace?: boolean;
  innerRef?: RefAttributes<HTMLLIElement>['ref'];
  badge?: React.ReactNode;
  target?: string;
  onClick?: () => void;
  isLoading?: boolean;
}) {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useContext(LayoutContext) || {};

  const sanitizeUrl = (url: string): string => {
    try {
      const urlObj = new URL(url, window.location.origin);

      return urlObj.pathname;
    } catch {
      // If URL parsing fails, just return the original string with query params removed
      return url.split('?')[0];
    }
  };

  const getCurrent = (url: string): boolean => {
    const sanitizedUrl = sanitizeUrl(url);
    const sanitizedPathname = sanitizeUrl(pathname);

    // Special handling for settings routes
    if (sanitizedUrl.startsWith('/settings')) {
      // For the main settings MenuItem ('/settings')
      if (sanitizedUrl === '/settings') {
        return sanitizedPathname.startsWith('/settings');
      }
      // For nested settings MenuItems ('/settings/workspace-members', '/settings/data', etc.)
      return sanitizedPathname === sanitizedUrl;
    }

    // Default behavior for non-settings routes
    return sanitizedPathname === sanitizedUrl;
  };

  const {
    name,
    href,
    icon,
    iconProps,
    current = getCurrent(href),
    withFrom,
    innerRef,
    badge,
    replace,
    target,
    onClick,
    isLoading,
    buttonClassName,
    ...rest
  } = props;

  return (
    <li key={name} {...rest} ref={innerRef} className={classNames('m-0', rest.className)}>
      <NavButton
        size={'sm'}
        color={'secondary'}
        weight={'ghost'}
        isActive={current}
        noBorder
        wFull
        replace={replace}
        to={withFrom ? `${href}?from=${pathname}` : href}
        icon={icon}
        iconProps={iconProps}
        onClick={() => {
          if (sidebarOpen) {
            setSidebarOpen?.(false);
          }
          onClick?.();
        }}
        className={classNames(
          'text-left flex flex-1 pl-2 group-hover:pr-16 py-1.5 font-normal',
          !current && 'hover:bg-black/5',
          buttonClassName
        )}
        target={target}
        isLoading={isLoading}
      >
        <div className={'flex flex-1 justify-between items-center truncate gap-2 pr-2'}>
          <span className={'truncate text-sm text-black'}>{name}</span>
          {badge}
        </div>
      </NavButton>
    </li>
  );
}
