'use client';

import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';
import { UnifiedReportRouter } from './UnifiedReportRouter';
import { getReportTypeFromSearchParams } from '../utils/getReportTypeFromSearchParams';

interface UnifiedDraftClientProps {
  parentId: string;
  childIdAfter?: string;
  latestSelectedAdsAccountId?: string;
}

export function UnifiedDraftClient({
  parentId,
  childIdAfter,
  latestSelectedAdsAccountId
}: UnifiedDraftClientProps) {
  const searchParams = useSearchParams();
  const reportType = getReportTypeFromSearchParams(searchParams);

  if (!reportType) {
    return (
      <div className={'flex w-full h-full items-center justify-center'}>
        <EmptyScreen
          title={'Report type required'}
          subtitle={`Please specify a report type using the 'type' parameter. Valid types: breakdown, categorization, uplift`}
          Icon={ExclamationTriangleIcon}
          buttonLabel={'Back to Home'}
          buttonProps={{ to: '/' }}
        />
      </div>
    );
  }

  return (
    <UnifiedReportRouter
      reportType={reportType}
      parentId={parentId}
      childIdAfter={childIdAfter}
      latestSelectedAdsAccountId={latestSelectedAdsAccountId}
    />
  );
}
