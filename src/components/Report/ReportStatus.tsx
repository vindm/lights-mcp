import { Bars3CenterLeftIcon } from '@heroicons/react/20/solid';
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
  },
  [AdBreakdownResultStatus.NOT_SET]: undefined
};
const AnimatedQueueListIcon = ({ className }: { className?: string }) => (
  <Bars3CenterLeftIcon className={`animate-pulse ${className}`} />
);

const AnimatedAISparkIcon = ({ className }: { className?: string }) => (
  <AISparkIcon className={`animate-pulse ${className}`} />
);

const reportStatusIcon = ({ hasMultipleNullTitles }: { hasMultipleNullTitles: boolean }) => {
  return hasMultipleNullTitles ? AnimatedQueueListIcon : AnimatedAISparkIcon;
};

export const ReportStatus = ({
  result,
  status,
  completed
}: {
  result?: AdBreakdownResult['result'];
  status?: AdBreakdownResult['status'];
  completed?: AdBreakdownResult['completed'];
}) => {
  const nullTitleCount =
    result?.filter((item) => item.title === null || item.body === null).length ?? 0;
  const hasMultipleNullTitles =
    nullTitleCount > 2 || (nullTitleCount === result?.length && nullTitleCount > 0);

  const reportStatusText = hasMultipleNullTitles
    ? {
        title: 'Some of your ads are using multiple headlines or primary texts',
        description: `For now we can’t breakdown data based on Facebook’s API restrictions, but we’re actively looking for a solution.`
      }
    : REPORT_STATUS_TEXT[status ?? AdBreakdownResultStatus.COMPLETED];

  if (!status || !reportStatusText || !completed) {
    return null;
  }

  return (
    <div className='mt-2'>
      <Alert
        icon={reportStatusIcon({ hasMultipleNullTitles })}
        color={'neutral'}
        data-testid={'report-status-alert'}
      >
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
