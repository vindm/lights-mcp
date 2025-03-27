import React from 'react';
import { classNames } from '#/packages/ui';

export const Formula: React.FC<React.ComponentProps<'div'>> = (props) => (
  <div
    {...props}
    className={classNames(
      props.className,
      'block bg-accent-3/[.05] rounded border border-accent-3/20 px-1.5 py-1 mt-1 max-w-full break-words'
    )}
  >
    <FormulaText>{props.children}</FormulaText>
  </div>
);
export const FormulaText: React.FC<React.ComponentProps<'p'>> = (props) => (
  <p
    {...props}
    className={classNames(
      props.className,
      'font-mono text-[11px] text-accent-9 max-w-full whitespace-break-spaces'
    )}
  />
);
