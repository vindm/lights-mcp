import React from 'react';
import { ModelField } from '#/packages/model-fields/types/ModelField';
import { classNames } from '#/packages/ui';
import { MetricLabelIcon } from '#/src/components/metrics/MetricsList';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const ChartYAxisLabel: React.FC<{
  type: AxisAssignmentGroup;
  fields: ModelField[];
  parentWidth?: number;
  focusedXAxisKey?: string;
  columnColorScale?: ColorScale;
}> = (props) => {
  const { type, fields, parentWidth = 0, focusedXAxisKey, columnColorScale } = props;

  if (!fields?.length) {
    return 'No fields';
  }

  const focusedField = fields.find((field) => field.propertyName === focusedXAxisKey);

  const limit = parentWidth > 600 ? 2 : 1;
  const shownItems = fields.slice(0, limit);
  const hiddenItems = fields.slice(limit);

  const labelItems = [
    ...shownItems.reduce<string[]>((acc, field) => [...acc, field.name], []),
    hiddenItems.length ? `and ${hiddenItems.length} more` : ''
  ].filter(Boolean);

  return (
    <div
      className={classNames(
        'flex items-center gap-x-2 truncate',
        'max-w-[40vw]',
        type === 1 ? 'flex-row-reverse' : ''
      )}
    >
      {columnColorScale ? (
        <div className={'flex flex-1 items-center'}>
          {fields.map((field, i) => (
            <div
              key={i}
              className={classNames(
                'flex items-center transition-opacity delay-300 duration-300 relative',
                type === 1 ? 'flex-row-reverse' : '',
                !focusedXAxisKey || field.propertyName === focusedXAxisKey
                  ? 'opacity-100 z-10'
                  : focusedField
                    ? 'opacity-80 z-0'
                    : focusedXAxisKey
                      ? 'opacity-50 z-0'
                      : ''
              )}
            >
              <MetricLabelIcon
                size={'xs'}
                propertyName={field.propertyName}
                colorScale={columnColorScale}
                withBorder={field.propertyName === focusedXAxisKey}
                className={classNames(
                  'outline outline-white',
                  type === 0 ? '-mr-[2px]' : '-ml-[2px]'
                )}
              />
            </div>
          ))}
        </div>
      ) : null}
      {labelItems?.length ? (
        <div
          className={classNames(
            `w-full truncate group-hover/header:w-fit group-hover/header:${type === 0 ? 'ml-2' : 'mr-2'} group-hover/header:opacity-100`
          )}
        >
          <span className={'truncate w-full'}>
            {[
              ...shownItems.reduce<string[]>((acc, field) => [...acc, field.name], []),
              hiddenItems.length ? `and ${hiddenItems.length} more` : ''
            ]
              .filter(Boolean)
              .join(', ')}
          </span>
        </div>
      ) : null}
    </div>
  );
};
