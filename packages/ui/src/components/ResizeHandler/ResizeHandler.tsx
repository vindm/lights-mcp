import React, { memo } from 'react';
import styles from './resizer.module.css';
import { classNames } from '../../utils';

export const ResizeHandler = memo(
  React.forwardRef<
    HTMLDivElement,
    React.ComponentProps<'div'> & {
      visible?: boolean;
      isResizing: boolean;
      orientation: 'horizontal' | 'vertical';
    }
  >((props, ref) => {
    const { isResizing, orientation = 'horizontal', visible = false, className, ...rest } = props;

    return (
      <div
        ref={ref}
        className={classNames(
          styles.resizer,
          orientation === 'horizontal'
            ? styles.resizer_horizontal
            : orientation === 'vertical'
              ? styles.resizer_vertical
              : '',
          visible ? styles.resizer_visible : '',
          isResizing && styles.resizer_resizing,
          className
        )}
        {...rest}
      />
    );
  })
);
