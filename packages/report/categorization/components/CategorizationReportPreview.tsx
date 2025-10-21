import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { Skeleton } from '#/packages/ui';
import { useTabsAnswers } from '../hooks/useTabsAnswers';

export const CategorizationReportPreview = ({ model }: { model: AdBreakdownModel }) => {
  const { tabsAnswers } = useTabsAnswers({ model, isPublic: false });
  const segments = model.modelData.segments || [];
  const displaySegments = segments.map((segment, index) => ({
    title: segment.name,
    count: tabsAnswers[index]?.data,
    isLoading: tabsAnswers[index]?.isLoading,
    icon: segment.icon
  }));

  return (
    <div className='h-[112px] w-full flex-0 flex flex-row justify-between items-center px-4 text-sm relative bg-neutral-100 rounded-t'>
      {displaySegments?.map((segment, idx) => (
        <Skeleton
          active={segment.isLoading}
          width={'30px'}
          key={`${segment.title.toLowerCase().replace(' ', '-')}-${idx}`}
        >
          <div className='text-dark-800'>
            {segment.icon} {segment.count}
          </div>
        </Skeleton>
      ))}
    </div>
  );
};
