'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ComponentType, ReactNode } from 'react';
import Button from '#/src/components/Button';
import { classNames } from '../../utils/classNames';

export function UiMenuItem(props: {
  component: ComponentType<any>;
  current: boolean;
  children: ReactNode | ReactNode[];
  [props: string]: any;
}) {
  const { component = 'div', current, children, ...rest } = props;

  return (
    <Button
      {...rest}
      component={component}
      wFull
      size={'lg'}
      color={'neutral'}
      noBorder
      isActive={current}
    >
      {children}
    </Button>
  );
}

export function UiIcon(props: { icon: ComponentType<any>; current: boolean }) {
  const { icon: Icon, current, ...rest } = props;

  return (
    <Icon
      {...rest}
      className={classNames(
        'text-black',
        current ? '' : 'group-hover:text-font-bold',
        'h-4 w-4 shrink-0'
      )}
      aria-hidden='true'
    />
  );
}

export default function MenuItem(props: {
  name: string;
  href: string;
  icon?: any;
  current?: boolean;
  innerRef?: React.Ref<any>;
}) {
  const pathname = usePathname();
  const { name, href, icon, current = pathname === href, innerRef, ...rest } = props;

  return (
    <li key={name} {...rest} ref={innerRef} style={{ margin: 0 }}>
      <UiMenuItem current={current} component={Link} href={href} className={'gap-x-3'}>
        {icon && <UiIcon icon={icon} current={current} />}
        <span className={'truncate'}>{name}</span>
      </UiMenuItem>
    </li>
  );
}
