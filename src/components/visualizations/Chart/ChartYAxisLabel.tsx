import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { MetricLabelIcon } from '#/src/components/metrics/MetricsList';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';
import { ModelField } from '#/src/types/ModelField';

export const ChartYAxisLabel: React.FC<{
  type: AxisAssignmentGroup;
  fields: ModelField[];
  parentWidth?: number;
  focusedXAxisKey?: string;
  columnColorScale?: ColorScale;
}> = (props) => {
  const { type, fields, parentWidth = 0, focusedXAxisKey, columnColorScale } = props;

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
                className={classNames(
                  'outline outline-white',
                  type === 0 ? '-mr-[2px]' : '-ml-[2px]'
                )}
              />
            </div>
          ))}
        </div>
      ) : null}
      <AnimatePresence>
        {labelItems?.length ? (
          <motion.div
            // initial={{ opacity: 0 }}
            // animate={{ opacity: !focusedXAxisKey || focusedField ? 1 : 0.5 }}
            // exit={{ opacity: 0 }}
            // transition={{ duration: 0.5, delay: 0.3 }}
            className={classNames(
              `truncate group-hover/header:w-fit group-hover/header:${type === 0 ? 'ml-2' : 'mr-2'} group-hover/header:opacity-100`
            )}
          >
            <span>
              {[
                ...shownItems.reduce<string[]>((acc, field) => [...acc, field.name], []),
                hiddenItems.length ? `and ${hiddenItems.length} more` : ''
              ]
                .filter(Boolean)
                .join(', ')}
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};
