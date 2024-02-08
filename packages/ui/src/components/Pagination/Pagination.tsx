import React, { useMemo } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/20/solid';
import { Button } from '#/packages/ui';

export interface PaginationProps {
  pageIndex: number;
  pageSize: number;
  total: number;
  onChange: (index: number) => void;
}

export const Pagination: React.FC<PaginationProps> = (props) => {
  const { pageIndex, pageSize, total, onChange } = props;

  const currentPageIndex = pageIndex;
  const currentPageSize = pageSize;

  const lastPage = Math.floor(total / currentPageSize);
  const rest = lastPage - currentPageIndex;

  const pageNavOptions = useMemo<(number | 'gap')[]>(() => {
    const items: (number | 'gap' | null)[] = [
      rest === 0 && currentPageIndex > 1 ? currentPageIndex - 2 : null,
      currentPageIndex > 0 ? currentPageIndex - 1 : null,
      currentPageIndex,
      rest > 0 ? currentPageIndex + 1 : null,
      currentPageIndex === 0 && rest > 1 ? currentPageIndex + 2 : null
    ].filter((item) => item !== null);

    if (currentPageIndex > 2) {
      items.unshift(0, 'gap');
    } else if (currentPageIndex > 0) {
      items.unshift(...new Array(currentPageIndex - 1).fill('').map((v, i) => i));
    }

    if (rest > 2) {
      items.push('gap', lastPage);
    } else if (rest === 2) {
      items.push(lastPage);
    }

    return items.filter((item) => item !== null) as (number | 'gap')[];
  }, [currentPageIndex, currentPageSize, lastPage, rest]);

  return (
    <div className={'flex items-center gap-2'}>
      <div className={'flex items-baseline gap-2'}>
        {pageNavOptions.map((pageIndex, i) =>
          pageIndex === 'gap' ? (
            <span key={i} className={'w-7 text-center text-lg font-medium leading-3'}>
              ...
            </span>
          ) : (
            <Button
              key={`${pageIndex}-page`}
              color={'tertiary'}
              weight={'ghost'}
              onClick={() => onChange(pageIndex)}
              isActive={currentPageIndex === pageIndex}
              isStatic={currentPageIndex === pageIndex}
            >
              {pageIndex + 1}
            </Button>
          )
        )}
      </div>
      <div className={'flex items-center'}>
        <Button
          color={'tertiary'}
          weight={'ghost'}
          icon={ArrowLeftIcon}
          isDisabled={currentPageIndex === 0}
          onClick={() => onChange(currentPageIndex - 1)}
        />
        <Button
          color={'tertiary'}
          weight={'ghost'}
          icon={ArrowRightIcon}
          isDisabled={rest === 0}
          onClick={() => onChange(currentPageIndex + 1)}
        />
      </div>
    </div>
  );
};
