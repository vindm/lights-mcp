'use client';
import React, { memo, useCallback, useMemo } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import {
  useModelFieldsByAdsAccountIds,
  useModelFieldsByAdsAccounts
} from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import {
  SidebarBody,
  SidebarCloseButton,
  SidebarContainer,
  SidebarDialog,
  SidebarHeader,
  SidebarHeading,
  SidebarOverlay,
  SidebarResizeHandler,
  Skeleton,
  useResizableElement
} from '#/packages/ui';
import { createDetailedBreakdownModelSpecs } from '#/src/components/AdBreakdown/createDetailedBreakdownModelSpecs';
import { BreakdownSelect } from '#/src/components/filters/BreakdownSelect';
import DateRangeFilter from '#/src/components/filters/DataRangeFilter/DateRangeFilter';
import { useAdDetailedBreakdownModel } from '#/src/hooks/useAdDetailedBreakdownModel';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsPeriod
} from '#/src/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { AdBreakdownReport } from './AdBreakdownReport';
import { AdBreakdownTitle } from './AdBreakdownTitle';

interface AdBreakdownSidbarProps {
  id?: ContentItem['id'];
  data: any;
  model: AdBreakdownModel;
  disabled?: boolean;
  closeModal: () => void;
  maxWidth: number;
  countAdId?: number;
}

export default function AdBreakdownReportSidebar(props: AdBreakdownSidbarProps) {
  const { data, closeModal } = props;

  return (
    <SidebarOverlay
      isOpen={Boolean(data)}
      isDismissable
      onOpenChange={(isOpen) => !isOpen && closeModal()}
    >
      <AdBreakdownReportSidebarContainer {...props} />
    </SidebarOverlay>
  );
}

export const AdBreakdownReportSidebarContainer = memo((props: AdBreakdownSidbarProps) => {
  const { id, data, model, closeModal, disabled, maxWidth } = props;

  const {
    ref,
    handlerRef,
    value: width,
    isResizing,
    handleHandlerPointerDown
  } = useResizableElement({
    direction: 'left',
    generation: 5,
    minValue: 300,
    defaultValue: maxWidth * 0.9,
    maxValue: maxWidth,
    storageKey: maxWidth > 600 ? 'breakdown-sidebar-width' : ''
  });

  return (
    <SidebarContainer ref={ref} width={`${width}px`} position={'right'}>
      <SidebarDialog className={'flex flex-col'}>
        {data ? (
          <AdBreakdownReportSidebarBody
            id={id}
            data={data}
            disabled={disabled}
            model={model}
            isResizing={isResizing}
            onClose={closeModal}
          />
        ) : null}
      </SidebarDialog>
      {data ? (
        <SidebarResizeHandler
          ref={handlerRef}
          isResizing={isResizing}
          onPointerDown={handleHandlerPointerDown}
        />
      ) : null}
    </SidebarContainer>
  );
});

const BaseAdBreakdownReportSidebarBody = React.forwardRef<
  HTMLDivElement,
  {
    id: ContentItem['id'];
    data: any[];
    model: AdBreakdownModel;
    disabled?: boolean;
    width: number;
    onClose?(): void;
  }
>((props, ref) => {
  const { id, disabled, data, model, onClose } = props;

  const { adsAccounts, modelData } = model;
  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const idAttr = (adsAccounts && AD_ID_BY_PLATFORM[adsAccounts?.[0]?.type]) || Breakdown.AD_ID;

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

  const compareDateRange = useMemo(
    () => ({
      period:
        subModel.modelData?.config.comparePeriod || subModel.modelData?.config.compareTimeRangeType
          ? createPeriod(
              subModel.modelData?.config.comparePeriod as AdBreakdownSpecsPeriod,
              subModel.modelData?.config.compareTimeRangeType
            )
          : null,
      timeRangeType: subModel.modelData?.config.compareTimeRangeType
    }),
    [subModel.modelData?.config.comparePeriod, subModel.modelData?.config.compareTimeRangeType]
  );

  const dateRange = useMemo(
    () => ({
      period: createPeriod(
        subModel.modelData.config.period as AdBreakdownSpecsPeriod,
        subModel.modelData.config.timeRangeType
      ),
      timeRangeType: subModel.modelData.config.timeRangeType
    }),
    [subModel.modelData.config.timeRangeType, subModel.modelData.config.period]
  );

  const handleDateRangeChange = useCallback(
    (period: any, timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM) =>
      subModel.setDateRange(
        period?.start ? { start: period.start.toString(), end: period.end.toString() } : period,
        timeRangeType
      ),
    [subModel.setDateRange]
  );

  const breakdownValue = subModel.modelData.config.breakdowns;
  const handleBreakdownChange = useCallback(
    (breakdowns) => {
      subModel.setBreakdown(breakdowns as Breakdown[], {
        allowedColumns:
          breakdowns?.length === 0 && breakdowns?.[0] === idAttr ? undefined : undefined
      });
    },
    [idAttr, subModel.setBreakdown]
  );

  return (
    <>
      <SidebarHeader>
        <SidebarHeading>
          <AdBreakdownTitle
            breakdowns={modelData.config.breakdowns}
            adsAccounts={model.adsAccounts}
            data={data}
          />
        </SidebarHeading>
        <SidebarCloseButton onPress={onClose} />
      </SidebarHeader>

      <SidebarBody ref={ref}>
        <div className='mt-4 flex items-start gap-2'>
          <DateRangeFilter
            size={'xs'}
            value={dateRange}
            compareValue={compareDateRange}
            onChange={handleDateRangeChange}
          />
          <BreakdownSelect
            size={'sm'}
            withAdId
            exclude={modelData?.config.breakdowns}
            value={subModel.modelData.config.breakdowns}
            adsAccounts={model.adsAccounts}
            onChange={handleBreakdownChange}
            buttonProps={breakdownButtonProps}
          />
        </div>
        <AdBreakdownReport model={subModel} disabled={disabled} countAdId={data?.countAdId} />
      </SidebarBody>
    </>
  );
});

const AdBreakdownReportSidebarBody = memo(BaseAdBreakdownReportSidebarBody);

const breakdownButtonProps = {
  'data-userflow-id': 'group-by',
  'data-testid': 'select-breakdown-dropdown'
};
