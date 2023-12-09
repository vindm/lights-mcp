import React from 'react';
import classNames from 'classnames';

export const Skeleton: React.FC<{
  active?: boolean;
  className?: string;
  wFull?: boolean;
  hFull?: boolean;
  children?: React.ReactNode;
}> = (props) => {
  const { active = true, wFull, hFull, className, children } = props;

  return active ? (
    <div
      className={classNames(
        'inline-flex rounded bg-black/10 animate-pulse [&>*]:opacity-0',
        { 'w-full': wFull, 'h-full': hFull },
        className
      )}
    >
      {children}
    </div>
  ) : (
    children || null
  );
};
