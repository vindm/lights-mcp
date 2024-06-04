import React from 'react';
import { ForwardRef } from 'react-is';
import { ButtonLoader } from './ButtonLoader';
import { Icon } from '../Icon/Icon';

export const getButtonIcon = (props: {
  isLoading?: boolean;
  loader?: React.FC<any>;
  icon?: React.ReactNode | React.FC<any> | typeof ForwardRef;
  iconProps?: { className?: string };
}) => {
  const { isLoading, loader: Loader = ButtonLoader, icon, iconProps } = props;

  return isLoading ? (
    <div className={'flex justify-center items-center'}>
      <Loader />
    </div>
  ) : icon ? (
    <Icon icon={icon} iconProps={iconProps} />
  ) : null;
};
