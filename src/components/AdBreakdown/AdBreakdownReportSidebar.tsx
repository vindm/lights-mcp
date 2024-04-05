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
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import {
  createBaseColumn,
  createSeriesAxisColumn
} from '#/src/hooks/AdBreakdownModel/utils/columns';
import { useAdDetailedBreakdownModel } from '#/src/hooks/useAdDetailedBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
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

const createDetailedBreakdownModelSpecs = (
  data: any,
  modelValue: AdBreakdownSpecs
): AdBreakdownSpecs =>
  structuredClone({
    config: {
      ...modelValue.config,
      selectedVisualization: ChartType.BAR,
      breakdown: Breakdown.AD_ID,
      dynamicFilters: [
        {
          operator: LOGICAL_OPERATOR.AND,
          conditions: [
            {
              propertyName: modelValue.config.breakdown,
              operator: STRING_COMPARISON.EQUALS,
              value: data[modelValue.config.breakdown]
            }
          ]
        }
      ]
    },
    columns: [
      ...[
        Breakdown.AD_ID,
        Breakdown.AD_NAME,
        Breakdown.ADSET_NAME,
        Breakdown.CAMPAIGN_NAME,
        Breakdown.FACEBOOK_PAGE_NAME
      ].map(createBaseColumn),
      ...modelValue.columns.filter((col) => col.propertyName !== modelValue.config.breakdown)
    ],
    visualizations: Object.entries(modelValue.visualizations).reduce(
      (acc, [chartType, data]) => ({
        ...acc,
        [chartType]: {
          ...data,
          columns: [
            ...[
              Breakdown.AD_NAME,
              Breakdown.ADSET_NAME,
              Breakdown.CAMPAIGN_NAME,
              Breakdown.FACEBOOK_PAGE_NAME
            ].map(createSeriesAxisColumn),
            ...data.columns.filter((col) => col.propertyName !== modelValue.config.breakdown)
          ]
        }
      }),
      {} as AdBreakdownSpecs['visualizations']
    )
  });

export default function AdBreakdownReportSidebar(props: AdBreakdownSidbarProps) {
  const { id, data, modelValue } = props;

  const input = useMemo<AdBreakdownSpecs | null>(() => {
    return data && modelValue ? createDetailedBreakdownModelSpecs(data, modelValue) : null;
  }, [data, modelValue]);

  const model = useAdDetailedBreakdownModel(id, input);
  const { data: modelFields } = useModelFieldsQuery(modelValue.config.adsAccountId);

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
                  <AdBreakdownTitle
                    breakDownField={modelFields?.find(
                      (field) => field.propertyName === modelValue?.config.breakdown
                    )}
                    data={data}
                  />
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
