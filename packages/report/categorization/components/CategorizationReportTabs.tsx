import React from 'react';
import { AdBreakdownModel, AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { classNames } from '#/packages/ui';
import { CategorizationReportTab } from './CategorizationReportTab';
import { filtersToString } from '../../utils/filtersToString';

export const CategorizationReportTabs = ({
  model,
  tabsAnswers
}: {
  model: AdBreakdownModel;
  tabsAnswers: { data: number; isLoading: boolean }[];
}) => {
  const adsAccountIds = model.modelData.config.adsAccountIds || [];
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const activeTab = model.modelData.config.activeTab;
  const setActiveTab = model.setActiveTab;

  const segments = model.modelData.segments || [];
  const setSegments = model.setCategorizationSegments;

  const handleSaveSegment = (
    segmentIndex: number,
    segmentData: { icon: string; name: string; filters: AdBreakdownSpecsFilter[] }
  ) => {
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
    condition: filtersToString(segment.filters, modelFieldsMap),
    filters: segment.filters
  }));

  return (
    <div className='max-w-screen overflow-x-auto'>
      <div
        className={classNames(
          'flex items-center my-6 bg-secondary-100 w-fit [&>*:first-child]:rounded-tl-xl [&>*:last-child]:rounded-tr-xl rounded-tr-xl rounded-tl-xl'
        )}
      >
        {displaySegments.map((tab, index) => (
          <CategorizationReportTab
            key={tab.id}
            activeTab={activeTab}
            index={index}
            onClick={() => setActiveTab(index)}
            adsAccountIds={adsAccountIds}
            onSave={handleSaveSegment}
            {...tab}
          />
        ))}
      </div>
    </div>
  );
};
