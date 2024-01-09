import React from 'react';
import { Heading, HeadingProps } from 'react-aria-components';
import { classNames } from '../../utils/classNames';

export type ModalHeadingProps = HeadingProps;

export const ModalHeading: React.FC<ModalHeadingProps> = (props) => (
  <Heading
    slot='title'
    {...props}
    className={classNames(
      props.className,
      'text-base font-semibold leading-6 text-gray-900 truncate'
    )}
  />
);
