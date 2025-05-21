import React from 'react';
import { DateRange } from 'react-aria';
import { AdsSelector } from '#/packages/ad-creative/components/AdsSelector';
import { AdBreakdownSpecsPeriod } from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Skeleton } from '#/packages/ui';
import DateRangeFilter from '#/src/components/filters/date-range/DateRangeFilter';
import { createPeriod } from '#/src/utils/date/createPeriod';

export const AdCreativesFilters = (props) => {
  const { model, adId, setAdId, ads, countAdId, idAttr } = props;

  return (
    <div className={'flex gap-2 items-center flex-wrap'}>
      <Skeleton active={!ads?.length || !adId}>
        <DateRangeFilter
          size={'xs'}
          value={{
            period: createPeriod(
              model.modelData.config.period as AdBreakdownSpecsPeriod,
              model.modelData.config.timeRangeType
            ),
            timeRangeType: model.modelData.config.timeRangeType,
            compareTo: model.modelData.config.compareTo,
            customLast: model.modelData.config.customLast,
            customSince: model.modelData.config.customSince
          }}
          onChange={(
            period: DateRange | null,
            timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM
          ) =>
            model.setDateRange(
              period?.start
                ? { start: period.start.toString(), end: period.end.toString() }
                : period,
              timeRangeType
            )
          }
        />
      </Skeleton>
      {countAdId > 1 ? (
        <Skeleton active={!ads?.length || !adId} width={'192px'}>
          <AdsSelector idAttr={idAttr} items={ads} selected={adId} setSelected={setAdId} />
        </Skeleton>
      ) : null}
    </div>
  );
};
