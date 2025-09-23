import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { REPORT_TYPE_TO_CONTENT_ITEM_TYPE, ReportType } from '../types';

export function getReportTypeFromSearchParams(searchParams: {
  get: (key: string) => string | null;
}): ContentItemType {
  const type = searchParams.get('type') as ReportType | null;

  if (type && REPORT_TYPE_TO_CONTENT_ITEM_TYPE[type]) {
    return REPORT_TYPE_TO_CONTENT_ITEM_TYPE[type];
  }

  return REPORT_TYPE_TO_CONTENT_ITEM_TYPE[ReportType.BREAKDOWN];
}
