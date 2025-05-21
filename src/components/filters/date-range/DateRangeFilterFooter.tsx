import { parseDate } from '@internationalized/date';
import { useAnalytics, useFlagWithAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { COMPARE_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { Button, Switch } from '#/packages/ui';
import { createComparePeriod } from '#/src/utils/date/createComparePeriod';

interface DateRangeFilterFooterProps {
  compareModeEnabled: boolean;
  setIntermediateState: React.Dispatch<React.SetStateAction<any>>;
  resetChanges: () => void;
  applyChanges: () => void;
  onClose: () => void;
  isDisabled?: boolean;
}

export const DateRangeFilterFooter: React.FC<DateRangeFilterFooterProps> = ({
  compareModeEnabled,
  setIntermediateState,
  resetChanges,
  applyChanges,
  isDisabled,
  onClose
}) => {
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const withCompare = useFlagWithAnalytics('superads.report.compare.dates');

  return (
    <div className='flex justify-between items-center p-6 py-4 border-gray-200 border-t'>
      <Switch
        className={'font-medium text-xs'}
        isSelected={compareModeEnabled}
        onChange={(isSelected) => {
          if (!subscription?.paid) {
            analytics.track('upgrade.paywall', {
              currentSubscription: subscription?.type,
              paywallType: PAYWALL_TYPE.COMPARE
            });
            paywallTrigger(PAYWALL_TYPE.COMPARE);
            onClose?.();
            return;
          }

          setIntermediateState((prev: any) => {
            const newComparePeriod = createComparePeriod(
              prev?.period,
              COMPARE_RANGE_TYPE.PREVIOUS_PERIOD
            );
            return {
              ...prev,
              compareValue: {
                timeRangeType: isSelected ? COMPARE_RANGE_TYPE.PREVIOUS_PERIOD : null,
                period:
                  isSelected && newComparePeriod
                    ? {
                        start: parseDate(newComparePeriod?.start),
                        end: parseDate(newComparePeriod?.end)
                      }
                    : null
              }
            };
          });
        }}
        tip={{
          content: withCompare ? 'Compare selected period to previous one' : 'Coming soon',
          positionStrategy: 'fixed',
          place: 'bottom'
        }}
        isDisabled={isDisabled || !withCompare}
      >
        Compare
      </Switch>

      <div className='flex items-center justify-center gap-2'>
        <Button
          size='md'
          color='neutral'
          weight='ghost'
          type='button'
          onClick={() => {
            resetChanges();
          }}
        >
          Cancel
        </Button>

        <Button
          size='md'
          color='primary'
          className='px-6'
          flex={true}
          data-testid='apply-date-range-button'
          justify={'center'}
          type='submit'
          onClick={() => applyChanges()}
          isDisabled={isDisabled}
        >
          Apply
        </Button>
      </div>
    </div>
  );
};
