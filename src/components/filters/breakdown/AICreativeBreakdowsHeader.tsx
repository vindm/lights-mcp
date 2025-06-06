import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { Tooltip } from '#/packages/ui/src/components/Tooltip';
import { AISparkIcon } from '#/packages/ui/src/icons/AISparkIcon';
import { classNames } from '#/packages/ui/src/utils/classNames';

export const AICreativeBreakdowsHeader: React.FC<{ adsAccounts?: AdsAccount[] }> = (props) => {
  const { adsAccounts } = props;
  const { subscription } = useSubscription();
  const aiDimensionsSyncing =
    subscription?.flags.aiDimension &&
    adsAccounts?.some((acc) => acc.creativeSyncLastSync === null);

  return (
    <div className='flex items-center gap-x-2'>
      <span>Creative breakdowns</span>

      <div
        className={classNames(
          'text-gray-500 text-[11px] bg-neutral-200 rounded-full py-0 px-2 flex items-center gap-x-1 justify-center',
          aiDimensionsSyncing && 'animate-pulse'
        )}
        data-tooltip-id={'ai-dimensions-syncing'}
      >
        <AISparkIcon className='w-3 h-3 inline' /> {aiDimensionsSyncing ? 'Generating...' : 'AI'}
      </div>

      {aiDimensionsSyncing && (
        <Tooltip
          id={'ai-dimensions-syncing'}
          content={'We are currently analyzing your data to generate creative breakdowns...'}
          place={'top'}
          positionStrategy={'fixed'}
        />
      )}
    </div>
  );
};
