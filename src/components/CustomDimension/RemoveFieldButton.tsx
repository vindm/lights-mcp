import React from 'react';
import { XMarkIcon } from '@heroicons/react/20/solid';
import { Button, ButtonProps, classNames } from '#/packages/ui';

export const RemoveFieldButton = (props: ButtonProps) => (
  <Button
    plain
    icon={XMarkIcon}
    {...props}
    className={classNames('text-gray-600 hover:text-gray-800 py-1', props.className)}
  />
);
