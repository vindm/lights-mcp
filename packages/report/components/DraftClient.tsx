'use client';

import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
import { UnifiedReportRouter } from './UnifiedReportRouter';
import { getReportTypeFromSearchParams } from '../utils/getReportTypeFromSearchParams';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';

interface DraftClientProps {
  parentId: string;
  childIdAfter?: string;
  latestSelectedAdsAccountId?: string;
}

export function DraftClient({
  parentId,
  childIdAfter,
  latestSelectedAdsAccountId
}: DraftClientProps) {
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
