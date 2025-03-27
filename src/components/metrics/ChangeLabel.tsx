import { ArrowDownIcon, ArrowUpIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';
import { classNames } from '#/packages/ui';

export const ChangeLabel = (props: {
  diff: number;
  format?: FieldRenderFormat;
  indicator?: 'icon' | 'char';
  shouldBePositive?: boolean;
  className?: string;
}) => {
  const {
    diff,
    format = FieldRenderFormat.PERCENTAGE,
    indicator = 'char',
    shouldBePositive = true,
    className
  } = props;

  return (
    <div
      className={classNames(
        'inline-flex items-center justify-stretch gap-x-0.5',
        className,
        diff === 0
          ? ''
          : (diff > 0 && shouldBePositive) || (diff < 0 && !shouldBePositive)
            ? 'text-green-700'
            : 'text-red-700'
      )}
    >
      {diff === 0 ? (
        ''
      ) : diff > 0 ? (
        indicator === 'icon' ? (
          <ArrowUpIcon className={'w-3 h-3 text-inherit inline'} />
        ) : (
          '+'
        )
      ) : indicator === 'icon' ? (
        <ArrowDownIcon className={'w-3 h-3 text-inherit inline'} />
      ) : (
        '-'
      )}
      <span className={'truncate'}>
        {diff === Infinity ? '∞' : formatValueShort(Math.abs(diff), format)}
      </span>
    </div>
  );
};
