import React, { useEffect, useState } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { SparklesIcon } from '@heroicons/react/20/solid';
import { ShareIcon } from '@heroicons/react/24/outline';
import { Button, Dropdown, TextInput } from '#/packages/ui';
import environmentConfig from '#/src/config/environmentConfig';
import { ContentItem } from '#/src/types/ContentItem';
import {
  usePublishReportMutation,
  useUnpublishReportMutation
} from '#/src/queries/usePublishReportMutation';
import { useAnalytics } from '#/src/app/analytics';

interface ShareReportButtonProps {
  report?: ContentItem;
  className?: string;
}

export function ShareReportButton(props: ShareReportButtonProps) {
  const report = props.report;

  const analytics = useAnalytics();
  const publishReport = usePublishReportMutation(report?.id);
  const unpublishReport = useUnpublishReportMutation(report?.id);

  const url = environmentConfig.domain + '/' + report?.publicKey;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      // set it back to default state after a while
      setTimeout(() => {
        setCopied(false);
      }, 1000);
    }
  }, [copied]);

  return (
    <Dropdown
      size={'md'}
      color={report?.published ? 'primary' : 'secondary'}
      weight={report?.published ? 'solid' : 'outline'}
      width={'400px'}
      placement={'bottom end'}
      withChevron={report?.published}
      icon={report?.published ? null : ShareIcon}
      label={report?.published ? 'Published' : 'Share report'}
    >
      {!report?.published && (
        <div className='p-4 flex flex-col justify-start items-start'>
          <h4 className={'font-semibold'}>Publish to web</h4>
          <span className='text-sm mt-2 mb-4'>
            Generate a link to easily share the report with colleagues for effortless access.
          </span>
          <Button
            onClick={() =>
              publishReport.mutateAsync().then(() => analytics.track('contentItem.publish'))
            }
            size='md'
            color='secondary'
            isLoading={publishReport.isPending}
          >
            {publishReport.isPending ? 'Publishing...' : 'Publish'}
          </Button>
        </div>
      )}
      {report?.published && (
        <div className='p-4'>
          <div className='flex items-center justify-between gap-x-6'>
            <span className='flex text-sm font-semibold gap-x-2 items-center'>
              This report is live
              <SparklesIcon className='inline-block h-5 w-5 -mt-2 text-primary-5' />
            </span>
            <CopyToClipboard text={url} onCopy={() => setCopied(true)}>
              <Button color={'secondary'} onClick={() => publishReport.mutate()}>
                {copied ? 'Copied!' : 'Copy link'}
              </Button>
            </CopyToClipboard>
          </div>

          <div className={'mt-3'}>
            <TextInput color={'neutral'} value={url} size={'small'} />
          </div>

          <Button
            className={'mt-3'}
            onClick={() => unpublishReport.mutate()}
            size='md'
            color='default'
            isLoading={unpublishReport.isPending}
          >
            {unpublishReport.isPending ? 'Unpublishing...' : 'Unpublish'}
          </Button>
        </div>
      )}
    </Dropdown>
  );
}
