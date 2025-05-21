'use client';

import React, { Key, forwardRef, useCallback, useMemo } from 'react';
import { QueryResultItem } from '#/packages/answer/types/AdBreakdownResult';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { useAdDetailedBreakdownModel } from '#/packages/model/hooks/useAdDetailedBreakdownModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsPeriod
} from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { SidebarBody, SidebarCloseButton, SidebarHeader, SidebarHeading } from '#/packages/ui';
import { createDetailedBreakdownModelSpecs } from '#/src/components/AdBreakdown/createDetailedBreakdownModelSpecs';
import { BreakdownControl } from '#/src/components/filters/breakdown/BreakdownControl';
import DateRangeFilter from '#/src/components/filters/date-range/DateRangeFilter';
import { ValuedAdBreakdownFilter } from '#/src/components/filters/filter/ValuedAdBreakdownFilter';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { AdBreakdownReport } from './AdBreakdownReport';
import { AdBreakdownTitle } from './AdBreakdownTitle';

type BaseAdBreakdownReportSidebarBodyProps = {
  id: ContentItem['id'];
  data: QueryResultItem;
  model: AdBreakdownModel;
  disabled?: boolean;
  onClose?(): void;
};

export const BaseAdBreakdownReportSidebarBody = forwardRef<
  HTMLDivElement,
  BaseAdBreakdownReportSidebarBodyProps
>(function AdBreakdownReportSidebarBody(props, ref) {
  const { id, disabled, data, model, onClose } = props;

  const { adsAccounts, modelData } = model;
  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const input = useMemo<AdBreakdownSpecs | null>(() => {
    return data && modelData
      ? createDetailedBreakdownModelSpecs({
          data,
          adsAccounts,
          modelData,
          modelFields,
          modelFieldsMap
        })
      : null;
  }, [data, modelData, adsAccounts, modelFields, modelFieldsMap]);

  const subModel = useAdDetailedBreakdownModel(id, input);

  const dateRange = useMemo(
    () => ({
      period: createPeriod(
        subModel.modelData.config.period as AdBreakdownSpecsPeriod,
        subModel.modelData.config.timeRangeType
      ),
      timeRangeType: subModel.modelData.config.timeRangeType,
      customLast: subModel.modelData.config.customLast,
      customSince: subModel.modelData.config.customSince
    }),
    [
      subModel.modelData.config.period,
      subModel.modelData.config.timeRangeType,
      subModel.modelData.config.customLast,
      subModel.modelData.config.customSince
    ]
  );

  const compareDateRange = useMemo(
    () => ({
      period:
        subModel.modelData.config.comparePeriod || subModel.modelData.config.compareTo
          ? createPeriod(
              subModel.modelData.config.comparePeriod as AdBreakdownSpecsPeriod,
              subModel.modelData.config.compareTo
            )
          : null,
      timeRangeType: subModel.modelData.config.compareTo
    }),
    [subModel.modelData.config.comparePeriod, subModel.modelData.config.compareTo]
  );

  const handleDateRangeChange = useCallback(
    (period: any, timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM) =>
      subModel.setDateRange(
        period?.start ? { start: period.start.toString(), end: period.end.toString() } : period,
        timeRangeType
      ),
    [subModel.setDateRange]
  );

  const handleBreakdownChange = useCallback(
    (key: Key | Key[]) => {
      const breakdowns = Array.isArray(key) ? key : [key];
      subModel.setBreakdown(breakdowns as Breakdown[]);
    },
    [subModel.setBreakdown]
  );

  return (
    <>
      <SidebarHeader>
        <SidebarHeading>
          <AdBreakdownTitle
            breakdowns={modelData.config.breakdowns}
            columns={modelData.columns}
            adsAccounts={model.adsAccounts}
            data={data}
          />
        </SidebarHeading>
        <SidebarCloseButton onPress={onClose} />
      </SidebarHeader>

      <SidebarBody ref={ref}>
        <div className='mt-4 flex items-start gap-2 flex-wrap'>
          <DateRangeFilter
            size={'xs'}
            value={dateRange}
            compareValue={compareDateRange}
            onChange={handleDateRangeChange}
          />
          {subModel.modelData.config.dynamicFilters?.map((filter, index) => (
            <ValuedAdBreakdownFilter
              key={filter.toString() + index}
              size={'sm'}
              index={index}
              disabled
              adsAccounts={subModel.adsAccounts}
              value={filter}
              isStatic={true}
              className={'flex flex-1 max-w-[600px] overflow-hidden'}
              buttonProps={{
                'data-testid': `valued-filter-${index}-dropdown`
              }}
              contentItemId={model.id}
              currency={subModel.modelData.config.convertToCurrency}
            />
          ))}
          <BreakdownControl
            withAdId
            value={subModel.modelData.config.breakdowns}
            disabled={disabled}
            convertToCurrency={subModel.modelData.config.convertToCurrency}
            adsAccounts={model.adsAccounts}
            adsAccountIds={subModel.modelData.config.adsAccountIds}
            contentItemId={id}
            columns={subModel.modelData.columns}
            onChange={handleBreakdownChange}
          />
        </div>
        <AdBreakdownReport model={subModel} disabled={disabled} countAdId={data?.countAdId} />
      </SidebarBody>
    </>
  );
});

const breakdownButtonProps = {
  'data-userflow-id': 'group-by',
  'data-testid': 'select-breakdown-dropdown'
};
