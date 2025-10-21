import { useState } from 'react';
import {
  AdBreakdownSpecsFilter,
  AdBreakdownSpecsSegment,
  AdBreakdownSpecsSegmentLaunchDateWithin
} from '#/packages/model/types/AdBreakdownModel';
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
  onSave,
  launchDateWithin,
  isLast,
  isPublic
}: {
  onClick: () => void;
  title: string;
  count?: number;
  isLoading: boolean;
  icon: string;
  condition: React.ReactNode;
  activeTab: number;
  index: number;
  adsAccountIds: string[];
  filters?: AdBreakdownSpecsFilter[];
  onSave: (segmentIndex: number, segment: AdBreakdownSpecsSegment) => void;
  launchDateWithin?: AdBreakdownSpecsSegmentLaunchDateWithin;
  isLast: boolean;
  isPublic: boolean;
}) => {
  const active = activeTab === index;
  const [isOpen, setIsOpen] = useState(false);
  const [isSubOpen, setIsSubOpen] = useState(false);

  const leftHover = activeTab === index + 1;
  const rightHover = activeTab === index - 1;

  return (
    <div className='relative group/tabs w-fit'>
      <div
        className={classNames(
          'absolute top-0 bg-secondary-300 w-4 h-4 opacity-0 duration-300 transition-opacity',
          leftHover && 'group-hover/tabs:opacity-100'
        )}
        style={{
          transform: `translateX(250px)`
        }}
      />

      <div
        className={classNames(
          'absolute top-0 bg-secondary-300 w-4 h-4 opacity-0 duration-300 transition-opacity',
          rightHover && 'group-hover/tabs:opacity-100'
        )}
        style={{
          transform: `translateX(-16px)`
        }}
      />

      <div
        className={classNames(
          'flex items-center justify-start p-6 w-[250px] gap-3 transition-colors duration-300 cursor-pointer z-30 relative group',
          !active && 'hover:bg-secondary-300 border-b border-gray-200',
          isOpen && 'bg-secondary-300',

          index === 0 && 'rounded-bl rounded-tl-xl',
          isLast && 'rounded-br rounded-tr-xl'
        )}
        onClick={onClick}
      >
        {isPublic ? null : (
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
            launchDateWithin={launchDateWithin}
          />
        )}
        <Skeleton active={isLoading} wFull className='w-12 h-10'>
          <span className='text-[32px] font-medium'>
            {typeof count === 'number'
              ? count
              : (count as unknown as { count: number })?.count || 0}
          </span>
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
    </div>
  );
};
