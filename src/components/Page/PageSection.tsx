import React from 'react';
import { classNames } from '#/packages/ui';

export const PageSection: React.FC<{
  className?: string;
  containerClassName?: string;
  icon?: React.FC<any>;
  title?: React.ReactNode;
  subTitle?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}> = (props) => {
  const { icon: Icon } = props;
  return (
    <div className={classNames('flex flex-col gap-y-4', props.className)}>
      <div
        className={classNames('flex justify-between items-end gap-x-4', props.containerClassName)}
      >
        <div>
          <div className='flex items-center gap-2 text-xs text-gray-450'>
            {Icon ? <Icon className={'w-4 h-4'} /> : null}
            <span className='block leading-4'>{props.title}</span>
          </div>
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
