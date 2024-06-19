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
import { useAdDetailedBreakdownModel } from '#/src/hooks/useAdDetailedBreakdownModel';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ContentItem } from '#/src/types/ContentItem';
import { AdBreakdownReport } from './AdBreakdownReport';
import { AdBreakdownTitle } from './AdBreakdownTitle';

interface AdBreakdownSidbarProps {
  id?: ContentItem['id'];
  data: any;
  model: AdBreakdownModel;
  disabled?: boolean;
  closeModal: () => void;
  modelValue: AdBreakdownSpecs;
  maxWidth: number;
  countAdId?: number;
}

export default function AdBreakdownReportSidebar(props: AdBreakdownSidbarProps) {
  const { id, data, model, modelValue, closeModal, disabled } = props;

  const { width, isResizing, handleHandlerMouseDown } = useResizableElement({
    minWidth: 300,
    defaultWidth: 1000,
    maxWidth: props.maxWidth,
    storageKey: 'breakdown-sidebar-width'
  });

  return (
    <SidebarOverlay
      isOpen={Boolean(data)}
      isDismissable
      onOpenChange={(isOpen) => !isOpen && closeModal()}
    >
      <SidebarContainer width={`${width}px`} position={'right'}>
        <SidebarDialog>
          {data ? (
            <>
              <AdBreakdownReportSidebarContent
                id={id}
                data={data}
                disabled={disabled}
                model={model}
                modelValue={modelValue}
                isResizing={isResizing}
                onClose={closeModal}
              />
              <SidebarResizeHandler isResizing={isResizing} onResize={handleHandlerMouseDown} />
            </>
          ) : null}
        </SidebarDialog>
      </SidebarContainer>
    </SidebarOverlay>
  );
}

const AdBreakdownReportSidebarContent = (props: {
  id: ContentItem['id'];
  data: any[];
  model: AdBreakdownModel;
  disabled?: boolean;
  onClose?(): void;
}) => {
  const { id, disabled, data, model, onClose } = props;
  const { modelFields } = model;

  const input = useMemo<AdBreakdownSpecs | null>(() => {
    return data && model.modelData
      ? createDetailedBreakdownModelSpecs({
          data,
          adsAccount: model.adsAccount,
          modelData: model.modelData,
          modelFields: model.modelFields,
          modelFieldsMap: model.modelFieldsMap
        })
      : null;
  }, [data, model.adsAccount, model.modelData, model.modelFields, model.modelFieldsMap]);

  const subModel = useAdDetailedBreakdownModel(id, input);

  console.log('break', input?.config.breakdown, subModel.modelData.config.breakdown, subModel);

  return (
    <>
      <SidebarHeader>
        <SidebarHeading>
          <AdBreakdownTitle
            breakDownField={modelFields?.find(
              (field) => field.propertyName === model.modelData?.config.breakdown
            )}
            data={data}
          />
        </SidebarHeading>
        <SidebarCloseButton onPress={onClose} />
      </SidebarHeader>

      <SidebarBody>
        <AdBreakdownReport model={subModel} disabled={disabled} countAdId={data?.countAdId} />
      </SidebarBody>
    </>
  );
};
