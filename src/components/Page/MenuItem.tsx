'use client';
import { usePathname } from 'next/navigation';
import { Button } from '#/src/components/Button';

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
      <Button size={'lg'} color={'neutral'} isActive={current} noBorder wFull to={href} icon={icon}>
        <span className={'truncate'}>{name}</span>
      </Button>
    </li>
  );
}
