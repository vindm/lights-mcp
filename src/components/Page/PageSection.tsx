import { classNames } from '#/packages/ui';
import React from 'react';

export const PageSection: React.FC<{
  className?: string;
  title?: React.ReactNode;
  subTitle?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}> = (props) => {
  return (
    <div className={classNames('flex flex-col gap-y-4', props.className)}>
      <div className={'mt-3 flex justify-between items-end gap-x-4'}>
        <div>
          <span className='block text-gray-700 font-semibold'>{props.title}</span>
          {props.subTitle ? (
            <p className={'text-sm font-medium text-gray-500 mt-1'}>{props.subTitle}</p>
          ) : null}
        </div>
        {props.actions}
      </div>

      <div>{props.children}</div>
    </div>
  );
};
