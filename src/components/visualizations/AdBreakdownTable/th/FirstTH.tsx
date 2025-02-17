import React, { memo, useMemo } from 'react';
import { ModelField } from '#/packages/model-field';
import { classNames } from '#/packages/ui';
import { TH, THProps } from '#/src/components/visualizations/AdBreakdownTable/th/TH';

export const FirstTH = memo<
  THProps & {
    field?: ModelField;
    isFirst: boolean;
    sticky: boolean;
    left?: number;
  }
>((props) => {
  const { left = 0, field, isFirst, sticky, ...rest } = props;

  const style = useMemo(
    () =>
      sticky
        ? {
            ...rest.style,
            left: `${left}px`
          }
        : rest.style,
    [sticky, left, rest.style]
  );

  return (
    <TH
      {...rest}
      className={classNames(
        rest.className,
        isFirst ? '[&>div]:border-l' : '',
        sticky ? 'sm:sticky left-0 z-20' : '',
        rest.isLastRow ? '[&>div]:rounded-bl' : ''
      )}
      style={style}
    >
      <div className={'flex flex-1'}>{props.children}</div>
    </TH>
  );
});
