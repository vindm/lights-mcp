import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Button, ButtonProps } from './Button';
import { classNames } from '../../utils';

export const DragButton = React.forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => (
  <Button
    ref={ref}
    size={'sm'}
    noBorder
    {...props}
    className={classNames('cursor-grab flex items-center text-gray-500 gap-0 p-0', props.className)}
  >
    {/* the negative margin is used to align to reduce the width of the drag icon to the standard used by other icons (16px) */}
    <EllipsisVerticalIcon className={'w-4 h-4 -ml-1'} />
    <EllipsisVerticalIcon className={'w-4 h-4 -ml-3'} />
  </Button>
));
