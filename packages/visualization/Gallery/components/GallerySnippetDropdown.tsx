import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { FC, useState } from 'react';
import { Dropdown, DropdownMenu, DropdownProps, IMenuItem, classNames } from '#/packages/ui';
import { ChartSize } from '../../common/types';

export const GallerySnippetDropdown: FC<
  Omit<DropdownProps, 'children'> & {
    items?: IMenuItem[];
  }
> = ({ items, ...rest }) => {
  const [open, setOpen] = useState(false);

  if (!items?.length) {
    return null;
  }

  return (
    <Dropdown
      icon={EllipsisHorizontalIcon}
      color={'neutral'}
      weight={'solid'}
      size={ChartSize.XS}
      {...rest}
      buttonProps={{
        ...rest.buttonProps,
        noBorder: true
      }}
      open={open}
      onOpenChange={setOpen}
      buttonClassName={classNames(
        'flex items-center justify-center overflow-hidden hover:!opacity-100',
        // hidden
        //   ? 'h-6 w-0 bg-opacity-0 group-hover:bg-opacity-1 group-hover:w-6 py-1 px-0 group-hover:p-1 my-1 mx-0 group-hover:m-1 opacity-0 group-hover:opacity-75'
        //   :
        'opacity-0 group-hover:opacity-75 w-6 m-1 p-1',
        '[transition:width_0.25s_0.1s,opacity_0.25s_0.1s,padding_0.25s_0.1s,margin_0.25s_0.1s]',
        open && 'opacity-100 w-6 m-1 p-1',
        rest.buttonClassName
      )}
      containerClassName={'absolute top-2 right-2 z-[9999]'}
    >
      <DropdownMenu selectedKeys={[]} items={items} selectionMode='single' />
    </Dropdown>
  );
};
