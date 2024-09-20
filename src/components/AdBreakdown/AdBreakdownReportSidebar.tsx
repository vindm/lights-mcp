'use client';
import React, { useMemo } from 'react';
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
import { AD_ID_BY_PLATFORM } from '#/src/constants/Platform';
import { useAdDetailedBreakdownModel } from '#/src/hooks/useAdDetailedBreakdownModel';
import { useModelFields } from '#/src/hooks/useModelFields';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsPeriod
} from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ContentItem } from '#/src/types/ContentItem';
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

export const AdBreakdownReportSidebarContainer = (props: AdBreakdownSidbarProps) => {
  const { id, data, model, closeModal, disabled, maxWidth } = props;

  const { width, isResizing, handleHandlerMouseDown } = useResizableElement({
    generation: 2,
    minWidth: 300,
    defaultWidth: maxWidth * 0.9,
    maxWidth,
    storageKey: maxWidth > 600 ? 'breakdown-sidebar-width' : ''
  });

  return (
    <SidebarContainer width={`${width}px`} position={'right'}>
      <SidebarDialog>
        {data ? (
          <>
            <AdBreakdownReportSidebarBody
              id={id}
              data={data}
              disabled={disabled}
              model={model}
              isResizing={isResizing}
              width={width}
              onClose={closeModal}
            />
            <SidebarResizeHandler isResizing={isResizing} onResize={handleHandlerMouseDown} />
          </>
        ) : null}
      </SidebarDialog>
    </SidebarContainer>
  );
};
const AdBreakdownReportSidebarBody = (props: {
  id: ContentItem['id'];
  data: any[];
  model: AdBreakdownModel;
  disabled?: boolean;
  width: number;
  onClose?(): void;
}) => {
  const { id, disabled, data, model, onClose } = props;

  const { adsAccount, modelData } = model;
  const { modelFields, modelFieldsMap } = useModelFields(adsAccount?.id);

  const input = useMemo<AdBreakdownSpecs | null>(() => {
    return data && modelData
      ? createDetailedBreakdownModelSpecs({
          data,
          adsAccount,
          modelData,
          modelFields,
          modelFieldsMap
        })
      : null;
  }, [data, modelData, adsAccount, modelFields, modelFieldsMap]);

  const subModel = useAdDetailedBreakdownModel(id, input);

  return (
    <>
      <SidebarHeader>
        <SidebarHeading>
          <AdBreakdownTitle
            breakDownField={modelFieldsMap?.get(modelData?.config.breakdown)}
            data={data}
          />
        </SidebarHeading>
        <SidebarCloseButton onPress={onClose} />
      </SidebarHeader>

      <SidebarBody>
        <div className='mt-4 flex items-start gap-2'>
          <DateRangeFilter
            size={'xs'}
            value={{
              period: createPeriod(
                subModel.modelData.config.period as AdBreakdownSpecsPeriod,
                subModel.modelData.config.timeRangeType
              ),
              timeRangeType: subModel.modelData.config.timeRangeType
            }}
            onChange={(period: any, timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM) =>
              subModel.setDateRange(
                period?.start
                  ? { start: period.start.toString(), end: period.end.toString() }
                  : period,
                timeRangeType
              )
            }
          />
          <BreakdownSelect
            size={'sm'}
            label='Group by'
            withAdId
            exclude={[modelData?.config.breakdown]}
            value={subModel.modelData.config.breakdown}
            adsAccount={model.adsAccount}
            onChange={(breakdown) => {
              subModel.setBreakdown(breakdown as Breakdown, {
                allowedColumns:
                  breakdown ===
                  ((adsAccount && AD_ID_BY_PLATFORM[adsAccount?.type]) || Breakdown.AD_ID)
                    ? undefined
                    : [breakdown]
              });
            }}
            buttonProps={{
              'data-userflow-id': 'group-by',
              'data-testid': 'select-breakdown-dropdown'
            }}
          />
        </div>
        <AdBreakdownReport model={subModel} disabled={disabled} countAdId={data?.countAdId} />
      </SidebarBody>
    </>
  );
};
