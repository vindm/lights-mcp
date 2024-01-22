import React from 'react';
import { ForwardRef, isValidElementType } from 'react-is';
import { classNames } from '../../utils/classNames';
import { ButtonLoader } from './ButtonLoader';

export const getButtonIcon = (props: {
  isLoading?: boolean;
  loader?: React.FC<any>;
  icon?: React.ReactNode | React.FC<any> | typeof ForwardRef;
  iconProps?: { className?: string };
}) => {
  const { isLoading, loader: Loader = ButtonLoader, icon: Icon, iconProps } = props;

  return isLoading ? (
    <div className={'flex justify-center items-center'}>
      <Loader />
    </div>
  ) : typeof Icon === 'string' ? (
    <img className='h-4 w-4' aria-hidden='true' src={Icon} />
  ) : isValidElementType(Icon) ? (
    <Icon {...iconProps} className={classNames('w-4 h-4 shrink-0', iconProps?.className)} />
  ) : (
    Icon
  );
};
