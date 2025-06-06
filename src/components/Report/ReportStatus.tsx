import {
  AdBreakdownResult,
  AdBreakdownResultStatus
} from '#/packages/answer/types/AdBreakdownResult';
import { Alert } from '#/packages/ui';
import { AISparkIcon } from '#/packages/ui/src/icons/AISparkIcon';

const REPORT_STATUS_TEXT = {
  [AdBreakdownResultStatus.COMPLETED]: undefined,
  [AdBreakdownResultStatus.FETCHING_INSIGHTS]: undefined,
  [AdBreakdownResultStatus.ANALYZING_CREATIVES]: {
    title: 'Analyzing your creatives',
    description: 'We’re breaking down your ad creatives to extract meaningful dimensions.'
  },
  [AdBreakdownResultStatus.CREATIVE_BREAKDOWN_OUT_OF_RANGE]: {
    title: 'Partial data available',
    description:
      'Only creatives from the past month have been analyzed. Some data may be missing or incomplete outside this range.'
  }
};
const ReportStatusIcon = () => {
  return <AISparkIcon className='animate-pulse' />;
};

export const ReportStatus = ({
  status,
  completed
}: {
  status?: AdBreakdownResult['status'];
  completed?: AdBreakdownResult['completed'];
}) => {
  const reportStatusText = REPORT_STATUS_TEXT[status ?? AdBreakdownResultStatus.COMPLETED];

  if (!status || !reportStatusText || !completed) {
    return null;
  }

  return (
    <div className='mt-2'>
      <Alert icon={ReportStatusIcon} color={'neutral'} data-testid={'report-status-alert'}>
        <div className={'w-full'}>
          {reportStatusText?.title && (
            <h3 className={'text-sm font-medium'}>{reportStatusText?.title}</h3>
          )}
          {reportStatusText?.description && (
            <p className={'text-sm'}>{reportStatusText?.description}</p>
          )}
        </div>
      </Alert>
    </div>
  );
};
