import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { defaultSegments } from '#/packages/report/categorization/const';
import { InitModelContext } from './initModelSpecs';
import { AdBreakdownSpecs } from '../../types/AdBreakdownModel';

export const initSegments = (value: Partial<AdBreakdownSpecs>, context?: InitModelContext) => {
  if (context?.reportType === ContentItemType.CATEGORIZATION_REPORT) {
    value.segments = value.segments?.length
      ? value.segments
      : context?.categorizationReportRules
        ? defaultSegments(context?.categorizationReportRules)
        : [];
  }
};
