import { useState } from 'react';
import { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import { Skeleton, Tooltip, classNames } from '#/packages/ui';
import { CategorizationReportTabEdit } from './CategorizationReportTabEdit';

export const CategorizationReportTab = ({
  onClick,
  title,
  count,
  isLoading,
  icon,
  condition,
  activeTab,
  index,
  adsAccountIds,
  filters,
  onSave
}: {
  onClick: () => void;
  title: string;
  count: number;
  isLoading: boolean;
  icon: string;
  condition: string;
  activeTab: number;
  index: number;
  adsAccountIds: string[];
  filters?: AdBreakdownSpecsFilter[];
  onSave: (
    segmentIndex: number,
    segment: { icon: string; name: string; filters: AdBreakdownSpecsFilter[] }
  ) => void;
}) => {
  const active = activeTab === index;
  const [isOpen, setIsOpen] = useState(false);
  const [isSubOpen, setIsSubOpen] = useState(false);

  const onLeftSubhover = activeTab === index - 1;
  const onRightSubhover = activeTab === index + 1;

  return (
    <div
      className={classNames(
        'bg-secondary-100 flex items-center justify-start p-6 max-w-[250px] truncate min-w-[200px] gap-3 w-fit border-b border-gray-200 transition-colors duration-300 cursor-pointer relative group',
        !active && 'hover:bg-secondary-300',
        isOpen && 'bg-secondary-300',
        active && 'bg-white border-t border-l border-r -mt-px rounded-t-xl relative z-10',
        !active &&
          'before:absolute before:top-0 before:w-2 before:h-full before:bg-secondary-300 before:opacity-0 before:transition-opacity before:duration-300',
        !active && (onLeftSubhover || onRightSubhover) && 'hover:before:opacity-100',
        !active && onLeftSubhover && 'before:-left-2',
        !active && onRightSubhover && 'before:-right-2'
      )}
      onClick={onClick}
    >
      <CategorizationReportTabEdit
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        _isSubOpen={isSubOpen}
        setIsSubOpen={setIsSubOpen}
        adsAccountIds={adsAccountIds}
        icon={icon}
        name={title}
        filters={filters || []}
        segmentIndex={index}
        onSave={onSave}
      />
      <Skeleton active={isLoading} wFull className='w-40 h-10'>
        <span className='text-[32px] font-medium'>{count || 0}</span>
      </Skeleton>
      <div className='flex flex-col items-start justify-center gap-0.5 truncate max-w-full'>
        <span className='font-semibold text-sm'>
          {icon} {title}
        </span>
        <span
          className='text-xs text-gray-500 truncate max-w-full'
          data-tooltip-id={`tab-condition-${index}`}
        >
          {condition}
        </span>

        <Tooltip
          id={`tab-condition-${index}`}
          content={condition}
          place='top'
          positionStrategy='fixed'
        />
      </div>
    </div>
  );
};
