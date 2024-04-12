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
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ContentItem } from '#/src/types/ContentItem';
import { AdBreakdownReport } from './AdBreakdownReport';
import { AdBreakdownTitle } from './AdBreakdownTitle';

interface AdBreakdownSidbarProps {
  id?: ContentItem['id'];
  data: any;
  disabled?: boolean;
  closeModal: () => void;
  modelValue: AdBreakdownSpecs;
  maxWidth: number;
  countAdId?: number;
}

export default function AdBreakdownReportSidebar(props: AdBreakdownSidbarProps) {
  const { id, data, modelValue, closeModal, disabled } = props;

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
            <AdBreakdownReportSidebarContent
              id={id}
              data={data}
              disabled={disabled}
              modelValue={modelValue}
              isResizing={isResizing}
              onClose={closeModal}
            />
          ) : null}
          <SidebarResizeHandler isResizing={isResizing} onResize={handleHandlerMouseDown} />
        </SidebarDialog>
      </SidebarContainer>
    </SidebarOverlay>
  );
}

const AdBreakdownReportSidebarContent = (props) => {
  const { id, disabled, data, modelValue, onClose } = props;

  const input = useMemo<AdBreakdownSpecs | null>(() => {
    return data && modelValue ? createDetailedBreakdownModelSpecs(data, modelValue) : null;
  }, [data, modelValue]);

  const model = useAdDetailedBreakdownModel(id, input);
  const { data: modelFields } = useModelFieldsQuery(modelValue.config.adsAccountId);

  return (
    <>
      <SidebarHeader>
        <SidebarHeading>
          <AdBreakdownTitle
            breakDownField={modelFields?.find(
              (field) => field.propertyName === modelValue?.config.breakdown
            )}
            data={data}
          />
        </SidebarHeading>
        <SidebarCloseButton onPress={onClose} />
      </SidebarHeader>

      <SidebarBody>
        <AdBreakdownReport model={model} disabled={disabled} countAdId={data?.countAdId} />
      </SidebarBody>
    </>
  );
};
