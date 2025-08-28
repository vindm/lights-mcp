import { PlusIcon } from '@heroicons/react/20/solid';
import { PencilIcon } from '@heroicons/react/24/outline';
import React, { memo, useMemo } from 'react';
import {
  Dropdown,
  DropdownMenuProps,
  DropdownProps,
  IMenuItem,
  MenuKey,
  classNames
} from '#/packages/ui';
import { MetricsDropdownContent } from './MetricsDropdownContent';

export type MetricsDropdownOption = IMenuItem & {
  value: MenuKey;
  label: string;
  description?: string;
  display?: string;
};

export type MetricsDropdownProps = Omit<DropdownProps, 'children'> &
  Pick<DropdownMenuProps, 'selectionMode'> & {
    selectedKeys?: MenuKey[];
    hiddenKeys?: MenuKey[];
    disabledKeys?: MenuKey[];
    onAction?: (value: MenuKey | MenuKey[]) => void;
    onSelectionChange?: (value: MenuKey | MenuKey[]) => void;
    display?: 'edit' | 'add';
    options: MetricsDropdownOption[];
    placeholder?: string;
    menuProps?: Omit<
      DropdownMenuProps,
      'selectedKeys' | 'selectionMode' | 'onAction' | 'onSelectionChange'
    >;
    withSearch?: boolean;
  };

export const MetricsDropdown: React.FC<MetricsDropdownProps> = memo((props) => {
  const {
    options,
    display,
    menuProps,
    selectedKeys,
    disabledKeys,
    hiddenKeys,
    selectionMode = 'multiple',
    placeholder = 'Search metric...',
    onAction,
    onSelectionChange,
    buttonProps,
    withSearch = true,
    ...rest
  } = props;

  const icon = useMemo(() => {
    if (display == 'edit') {
      return (props: React.SVGProps<SVGSVGElement>) => (
        <PencilIcon
          {...props}
          className={classNames(props.className, 'w-3 h-3 m-0.5')}
          strokeWidth={2}
        />
      );
    } else if (selectionMode == 'multiple' || display === 'add') {
      return PlusIcon;
    } else {
      return undefined;
    }
  }, [selectionMode, display]);

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'white'}
      weight={selectedKeys?.length ? 'ghost' : 'outline'}
      width={'350px'}
      buttonProps={{
        flex: true,
        ...buttonProps
      }}
      icon={icon}
      label={display == 'edit' ? 'Change metrics' : 'Add metric'}
      {...rest}
    >
      <MetricsDropdownContent
        options={options}
        menuProps={menuProps}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        hiddenKeys={hiddenKeys}
        selectionMode={selectionMode}
        onAction={onAction}
        onSelectionChange={onSelectionChange}
        placeholder={placeholder}
        withSearch={withSearch}
      />
    </Dropdown>
  );
});
