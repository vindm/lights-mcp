import { DialogTrigger, Popover } from 'react-aria-components';
import { Button, classNames } from '#/packages/ui';
import { QuestionMarkCircleIcon } from '@heroicons/react/20/solid';
import React from 'react';

export const FormFieldHelp = (props) => {
  return (
    <DialogTrigger>
      <Button plain icon={QuestionMarkCircleIcon} iconProps={{ className: 'text-gray-400' }} />
      <Popover
        placement='bottom start'
        className={classNames(
          'overflow-y-auto bg-white rounded shadow-lg ring-1 ring-black ring-opacity-5 text-sm w-72 p-2',
          'entering:animate-in entering:fade-in entering:zoom-in-95 exiting:animate-out exiting:fade-out exiting:zoom-out-95 fill-mode-forwards'
        )}
      >
        {props.children}
      </Popover>
    </DialogTrigger>
  );
};
