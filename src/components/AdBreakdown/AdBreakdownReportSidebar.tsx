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
  useResizableElement
} from '#/packages/ui';
import { createDetailedBreakdownModelSpecs } from '#/src/components/AdBreakdown/createDetailedBreakdownModelSpecs';
import DateRangeFilter from '#/src/components/filters/DataRangeFilter/DateRangeFilter';
import { useAdDetailedBreakdownModel } from '#/src/hooks/useAdDetailedBreakdownModel';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsPeriod
} from '#/src/types/AdBreakdownModel';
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
    minWidth: 300,
    defaultWidth: 1000,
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
  onClose?(): void;
}) => {
  const { id, disabled, data, model, onClose } = props;

  const adsAccount = useWorkspaceAdsAccount(model.modelData.config.adsAccountId);
  const { modelFields, modelFieldsMap } = useModelFields(adsAccount?.id);

  const input = useMemo<AdBreakdownSpecs | null>(() => {
    return data && model.modelData
      ? createDetailedBreakdownModelSpecs({
          data,
          adsAccount,
          modelData: model.modelData,
          modelFields,
          modelFieldsMap
        })
      : null;
  }, [data, model.modelData, adsAccount, modelFields, modelFieldsMap]);

  const subModel = useAdDetailedBreakdownModel(id, input);

  return (
    <>
      <SidebarHeader>
        <SidebarHeading>
          <AdBreakdownTitle
            breakDownField={modelFieldsMap?.get(model.modelData?.config.breakdown)}
            data={data}
          />
        </SidebarHeading>
        <SidebarCloseButton onPress={onClose} />
      </SidebarHeader>

      <SidebarBody>
        <div className='mt-4 flex items-start p-2m'>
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
        </div>
        <AdBreakdownReport model={subModel} disabled={disabled} countAdId={data?.countAdId} />
      </SidebarBody>
    </>
  );
};
