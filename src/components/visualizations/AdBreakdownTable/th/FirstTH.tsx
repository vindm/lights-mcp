import React from 'react';
import { ModelField } from '#/packages/model-field';
import { getGroupingLabel } from '#/packages/model-field/utils/getGroupingLabel';
import { classNames, firstLetterUp } from '#/packages/ui';
import { TH, THProps } from '#/src/components/visualizations/AdBreakdownTable/th/TH';

export const FirstTH = React.memo<
  THProps & {
    field?: ModelField;
  }
>((props) => {
  const { field, isLoading, showHeaderPlaceholder, ...rest } = props;

  return (
    <TH
      {...rest}
      isLoading={isLoading}
      showHeaderPlaceholder={showHeaderPlaceholder}
      className={classNames(
        rest.className,
        'sm:sticky left-0 z-20 [&>div]:border-l [&>div]:rounded-bl'
      )}
    >
      {getGroupingLabel(field).split(' ').map(firstLetterUp).join(' ')}
    </TH>
  );
});
