'use client';
import React, { useMemo } from 'react';
import deepClone from 'deep-clone';
import {
  SidebarOverlay,
  SidebarContainer,
  SidebarDialog,
  SidebarBody,
  SidebarHeader,
  SidebarHeading,
  SidebarCloseButton,
  SidebarResizeHandler,
  useResizableElement
} from '#/packages/ui';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { useAdDetailedBreakdownModel } from '#/src/hooks/useAdDetailedBreakdownModel';
import { AdBreakdownReport } from './AdBreakdownReport';
import { AdBreakdownTitle } from './AdBreakdownTitle';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

interface AdBreakdownSidbarProps {
  data: any;
  disabled?: boolean;
  closeModal: () => void;
  modelValue: AdBreakdownSpecs;
  maxWidth: number;
  countAdId?: number;
}

export default function AdBreakdownReportSidebar(props: AdBreakdownSidbarProps) {
  const { data, modelValue } = props;

  const input = useMemo(() => {
    return data && modelValue
      ? deepClone({
          ...modelValue,
          selectedChartType: ChartType.BAR,
          breakdown: Breakdown.AD_ID,
          filters: [
            {
              operator: 'AND',
              conditions: [
                {
                  fieldName: modelValue.config.breakdown,
                  operator: 'EQUALS',
                  value: data[modelValue.config.breakdown]
                }
              ]
            }
          ],
          vizAttributes: {
            BAR: ['adName', 'adsetName', 'campaignName', 'facebookPageName'],
            LINE: ['adName', 'adsetName', 'campaignName', 'facebookPageName'],
            TABLE: ['adName', 'adsetName', 'campaignName', 'facebookPageName']
          }
        })
      : null;
  }, [data, modelValue]);

  const model = useAdDetailedBreakdownModel(input, () => undefined);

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
      onOpenChange={(isOpen) => !isOpen && props.closeModal()}
    >
      <SidebarContainer width={`${width}px`} position={'right'}>
        <SidebarDialog>
          {({ close }) => (
            <>
              <SidebarHeader>
                <SidebarHeading>
                  <AdBreakdownTitle breakdown={modelValue?.config.breakdown} data={data} />
                </SidebarHeading>
                <SidebarCloseButton onPress={close} />
              </SidebarHeader>

              <SidebarBody>
                <AdBreakdownReport
                  model={model}
                  disabled={props.disabled}
                  countAdId={data?.countAdId}
                />
              </SidebarBody>

              <SidebarResizeHandler isResizing={isResizing} onResize={handleHandlerMouseDown} />
            </>
          )}
        </SidebarDialog>
      </SidebarContainer>
    </SidebarOverlay>
  );
}
