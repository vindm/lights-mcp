import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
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

  const id = rest?.header?.column.id;
  const { attributes, isDragging, listeners, setNodeRef, transform } = useSortable({
    id: id || ''
  });

  const style = useMemo(
    () => ({
      ...rest.style,
      opacity: isDragging ? 0.8 : 1,
      zIndex: isDragging ? 2 : sticky ? 1 : 0,
      ...(sticky && !isDragging
        ? {
            left: `${left}px`,
            position: 'sticky'
          }
        : {
            position: 'relative',
            transform: CSS.Translate.toString(transform), // translate instead of transform to avoid squishing
            transition: 'width transform 0.2s ease-in-out'
          })
    }),
    [sticky, left, rest.style, isDragging, transform]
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
      ref={setNodeRef}
    >
      <div className={'flex flex-1 h-full items-center cursor-grab'} {...attributes} {...listeners}>
        {props.children}
      </div>
    </TH>
  );
});
