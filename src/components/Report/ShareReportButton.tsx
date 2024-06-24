import { SparklesIcon } from '@heroicons/react/20/solid';
import {
  ClipboardDocumentCheckIcon,
  ClipboardDocumentIcon,
  ClipboardIcon,
  ShareIcon
} from '@heroicons/react/24/outline';
import React, { useEffect, useState } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { Button, Dropdown, TextInput, Tooltip, classNames } from '#/packages/ui';
import { useAnalytics } from '#/src/app/analytics';
import environmentConfig from '#/src/config/environmentConfig';
import {
  usePublishReportMutation,
  useUnpublishReportMutation
} from '#/src/queries/usePublishReportMutation';
import { ContentItem } from '#/src/types/ContentItem';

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
      const timeout = setTimeout(() => {
        setCopied(false);
      }, 3000);

      return () => {
        clearTimeout(timeout);
      };
    }
  }, [copied]);

  return (
    <Dropdown
      size={'md'}
      color={report?.published ? 'primary' : 'secondary'}
      weight={report?.published ? 'solid' : 'outline'}
      width={'400px'}
      placement={'bottom end'}
      withChevron
      // icon={
      //   <div
      //     className={classNames(
      //       'w-3 h-3 rounded-full',
      //       report?.published ? 'bg-green-500' : 'bg-gray-500'
      //     )}
      //   />
      // }
      label={report?.published ? 'Published' : 'Unpublished'}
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
          </div>

          <div
            className={'mt-3 flex items-center w-full relative'}
            data-tooltip-id={'copy-report-link'}
          >
            <TextInput
              side={'left'}
              color={'neutral'}
              value={url}
              size={'small'}
              className={'flex-1 truncate border-r-1 border-r-black'}
              truncate
            />
            <CopyToClipboard text={url} onCopy={() => setCopied(true)}>
              <Button
                side={'right'}
                size={'md'}
                color={'secondary'}
                className={'bg-neutral-3 border-neutral-3 text-black'}
                clickArea
                icon={copied ? ClipboardDocumentCheckIcon : ClipboardDocumentIcon}
                onClick={() => publishReport.mutate()}
              >
                {/*{copied ? 'Copied!' : 'Copy link'}*/}
              </Button>
            </CopyToClipboard>

            <Tooltip id={'copy-report-link'} place={'bottom'} positionStrategy={'fixed'}>
              {copied ? 'Copied!' : 'Copy link'}
            </Tooltip>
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
