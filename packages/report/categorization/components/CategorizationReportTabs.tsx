import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { AdBreakdownModel, AdBreakdownSpecsSegment } from '#/packages/model/types/AdBreakdownModel';
import { classNames } from '#/packages/ui';
import { AdBreakdownFilterLabel } from '#/src/components/filters/filter/AdBreakdownFilterLabel';
import { CategorizationReportTab } from './CategorizationReportTab';
import { useTabsAnswers } from '../hooks/useTabsAnswers';

export const CategorizationReportTabs = ({
  model,
  isPublic
}: {
  model: AdBreakdownModel;
  isPublic: boolean;
}) => {
  const { tabsAnswers } = useTabsAnswers({ model, isPublic });

  const adsAccountIds = model.modelData.config.adsAccountIds || [];

  const activeTab = model.modelData.config.activeTab || 0;
  const setActiveTab = model.setActiveTab;

  const segments = model.modelData.segments || [];
  const setSegments = model.setCategorizationSegments;

  const handleSaveSegment = (segmentIndex: number, segmentData: AdBreakdownSpecsSegment) => {
    const updatedSegments = [...segments];
    updatedSegments[segmentIndex] = segmentData;

    setSegments(updatedSegments);
  };

  const displaySegments = segments.map((segment, index) => ({
    id: index + 1,
    title: segment.name,
    count: tabsAnswers[index]?.data,
    isLoading: tabsAnswers[index]?.isLoading,
    icon: segment.icon,
    condition:
      (!segment.filters || segment.filters.length === 0) && !segment.launchDateWithin ? (
        <span className='text-xs text-gray-500'>
          <ExclamationCircleIcon className='w-4 h-4' /> Conditions not set
        </span>
      ) : (
        <AdBreakdownFilterLabel
          value={segment.filters[0]}
          adsAccounts={model.adsAccounts}
          currency={model.modelData.config.convertToCurrency}
          launchDateWithin={segment.launchDateWithin}
        />
      ),
    filters: segment.filters,
    launchDateWithin: segment.launchDateWithin
  }));

  return (
    <div className='max-w-screen overflow-x-auto'>
      <div
        className={classNames(
          'flex items-center mt-6 bg-secondary-100 w-fit [&>*:first-child]:rounded-tl-xl [&>*:last-child]:rounded-tr-xl rounded-tr-xl rounded-tl-xl relative',
          'rounded-b'
        )}
        data-userflow-id='categorization-report-tabs'
      >
        <div
          className={classNames(
            'absolute top-0 w-[250px] h-full bg-white border rounded-t-xl transition-transform duration-300 ease-in-out z-20',

            activeTab === 0 && 'rounded-bl',
            activeTab === displaySegments.length - 1 && 'rounded-br'
          )}
          style={{
            transform: `translateX(${activeTab * 250}px)`
          }}
        />

        {displaySegments.map((tab, index) => (
          <CategorizationReportTab
            key={tab.id}
            activeTab={activeTab}
            index={index}
            onClick={() => setActiveTab(index)}
            adsAccountIds={adsAccountIds}
            onSave={handleSaveSegment}
            isLast={index === displaySegments.length - 1}
            isPublic={isPublic}
            {...tab}
          />
        ))}
      </div>
    </div>
  );
};
