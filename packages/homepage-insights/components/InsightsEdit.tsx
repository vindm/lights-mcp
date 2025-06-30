import React, { useCallback, useState } from 'react';
import { AdBreakdownSpecsPeriod, TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Button } from '#/packages/ui';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import DateRangeFilter from '#/src/components/filters/date-range/DateRangeFilter';
import { DateRangeFilterValue } from '#/src/components/filters/date-range/types';
import { TimeBucketSelect } from '#/src/components/visualizations/LineChart/TimeBucketSelect';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { WorkspaceWidget } from '../types/WorkspaceWidget';

export const InsightsEdit: React.FC<{
  currentWidget: Omit<WorkspaceWidget, 'id'> | WorkspaceWidget;
  onApply: (updates: Partial<Omit<WorkspaceWidget, 'id'>>) => void;
  onClose: () => void;
}> = ({ currentWidget, onApply, onClose }) => {
  const [adsAccountIds, setAdsAccountIds] = useState<string[]>(currentWidget.adAccountIds);
  const [timeBucket, setTimeBucket] = useState<TimeBucket>(currentWidget.timeBucket);
  const [dateRange, setDateRange] = useState<DateRangeFilterValue>({
    period: createPeriod(currentWidget.periodSpec, currentWidget.timeRangeType, {
      customLast: currentWidget.customLast,
      customSince: currentWidget.customSince
    }),
    timeRangeType: currentWidget.timeRangeType,
    customLast: currentWidget.customLast || undefined,
    customSince: currentWidget.customSince || undefined
  });

  const handleDateRangeChange = (
    period: AdBreakdownSpecsPeriod | null,
    timeRangeType: TIME_RANGE_TYPE,
    compare?: {
      period?: AdBreakdownSpecsPeriod | null;
      timeRangeType?: any;
    },
    customLast?: { n: number; unit: CUSTOM_LAST_UNIT },
    customSince?: { start: string }
  ) => {
    setDateRange({
      period: createPeriod(period, timeRangeType, {
        customLast,
        customSince
      }),
      timeRangeType,
      compare,
      customLast,
      customSince
    });
  };

  const applyChanges = useCallback(() => {
    // Convert DateRange back to AdBreakdownSpecsPeriod for storage
    let periodSpec: AdBreakdownSpecsPeriod | undefined;

    if (dateRange.period?.start && dateRange.period?.end) {
      const start = dateRange.period.start;
      const end = dateRange.period.end;

      periodSpec = {
        start: start.toString(),
        end: end.toString()
      };
    }

    onApply({
      adAccountIds: adsAccountIds,
      timeBucket: timeBucket,
      timeRangeType: dateRange.timeRangeType || TIME_RANGE_TYPE.LAST_7_DAYS,
      periodSpec: periodSpec,
      customLast: dateRange.customLast || undefined,
      customSince: dateRange.customSince || undefined
    });
    onClose();
  }, [adsAccountIds, dateRange, timeBucket, onApply, onClose]);

  return (
    <div className='flex flex-col gap-4 p-4'>
      <h2 className='font-medium text-base'>Edit widget</h2>
      <div className='flex gap-2 h-fit flex-col w-full xs:w-fit'>
        <AdAccountSelect
          size={'sm'}
          value={adsAccountIds}
          onChange={(keys) => {
            setAdsAccountIds(keys as string[]);
          }}
          containerClassName='w-full'
          buttonClassName='w-full'
        />

        <div className='flex xs:flex-row flex-col gap-2 w-full'>
          <DateRangeFilter size={'sm'} value={dateRange} onChange={handleDateRangeChange} />

          <TimeBucketSelect
            value={timeBucket}
            onChange={(value) => {
              if (value) {
                setTimeBucket(value);
              }
            }}
            size='sm'
          />
        </div>
      </div>

      <div className='flex items-center justify-end gap-2'>
        <Button
          size='md'
          color='neutral'
          weight='ghost'
          type='button'
          onClick={() => {
            onClose();
          }}
        >
          Cancel
        </Button>

        <Button
          size='md'
          color='primary'
          flex={true}
          data-testid='apply-date-range-button'
          justify={'center'}
          type='submit'
          onClick={() => applyChanges()}
        >
          Apply
        </Button>
      </div>
    </div>
  );
};
