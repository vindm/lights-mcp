import React from 'react';
import { isValidElementType } from 'react-is';
import { classNames } from '../../utils/classNames';
import { ButtonProps } from './types';
import { ButtonLoader } from './ButtonLoader';

export const getButtonIcon = (
  props: Pick<ButtonProps, 'isLoading' | 'loader' | 'icon' | 'iconProps'>
) => {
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
