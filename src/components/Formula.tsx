import React from 'react';
import { Text, TextProps } from 'react-aria-components';
import { classNames } from '#/packages/ui';

export const Formula: React.FC<TextProps> = (props) => (
  <div
    {...props}
    className={classNames(
      props.className,
      'block bg-accent-8/[.05] rounded border border-accent-7/20 px-1.5 py-1 mt-1'
    )}
  >
    <FormulaText>{props.children}</FormulaText>
  </div>
);
export const FormulaText: React.FC<React.ComponentProps<'p'>> = (props) => (
  <span {...props} className={classNames(props.className, 'font-mono text-xs text-accent-8')} />
);
