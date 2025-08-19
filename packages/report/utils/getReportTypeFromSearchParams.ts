import { ReportType } from '../types';

export function getReportTypeFromSearchParams(searchParams: {
  get: (key: string) => string | null;
}): ReportType | null {
  const type = searchParams.get('type');
  if (type && ['breakdown', 'categorization', 'uplift'].includes(type)) {
    return type as ReportType;
  }

  return 'breakdown';
}
