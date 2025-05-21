'use client';

import React, { FC, memo } from 'react';
import { QueryResultItem } from '#/packages/answer/types/AdBreakdownResult';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import {
  SidebarContainer,
  SidebarDialog,
  SidebarOverlay,
  SidebarResizeHandler,
  useResizableElement
} from '#/packages/ui';
import { BaseAdBreakdownReportSidebarBody } from './AdBreakdownReportSidebarBody';

interface AdBreakdownSidebarProps {
  id: ContentItem['id'];
  data: QueryResultItem;
  model: AdBreakdownModel;
  disabled?: boolean;
  closeModal: () => void;
  maxWidth: number;
}

const AdBreakdownReportSidebarBody = memo(BaseAdBreakdownReportSidebarBody);

const AdBreakdownReportSidebar: FC<AdBreakdownSidebarProps> = (props) => {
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
};

const AdBreakdownReportSidebarContainer = memo((props: AdBreakdownSidebarProps) => {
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
    <SidebarContainer
      ref={ref as React.RefObject<HTMLDivElement>}
      width={`${width}px`}
      position={'right'}
    >
      <SidebarDialog className={'flex flex-col'}>
        {data ? (
          <AdBreakdownReportSidebarBody
            id={id}
            data={data}
            disabled={disabled}
            model={model}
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

export default AdBreakdownReportSidebar;
