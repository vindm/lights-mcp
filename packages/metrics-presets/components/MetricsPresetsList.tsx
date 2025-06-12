import { Skeleton } from '#/packages/ui';
import { MetricPresetButton } from './MetricPresetButton';
import { useMetricsPresets } from './MetricsPresetsContext';

export const MetricsPresetsList = () => {
  const {
    state: { categories, isLoadingPresets }
  } = useMetricsPresets();

  return (
    <div className='w-[35%] flex flex-col gap-y-5 py-5 pl-6 pr-3 overflow-y-auto'>
      {isLoadingPresets ? (
        <>
          <div className='w-full flex flex-col gap-y-1'>
            <Skeleton className='w-1/3 h-4' />
            <Skeleton className='w-full h-8' />
            <Skeleton className='w-full h-8' />
            <Skeleton className='w-full h-8' />
          </div>

          <div className='w-full flex flex-col gap-y-1'>
            <Skeleton className='w-1/2 h-4' />
            <Skeleton className='w-full h-8' />
            <Skeleton className='w-full h-8' />
          </div>
        </>
      ) : (
        categories.map((category) => {
          return (
            <div key={category.categoryType} className='w-full flex flex-col gap-y-1'>
              <span className='text-gray-600 text-xs font-medium mb-0.5'>
                {category.categoryName}
              </span>

              {category.presets.map((preset) => {
                return <MetricPresetButton key={preset.id} preset={preset} category={category} />;
              })}
            </div>
          );
        })
      )}
    </div>
  );
};
