import React, { useEffect, useState } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { SparklesIcon, UserPlusIcon } from '@heroicons/react/20/solid';
import { usePublishReportMutation, useUnpublishReportMutation } from '#/src/api/contentItem';
import environmentConfig from '#/src/config/environmentConfig';
import { ContentItem } from '#/src/types/ContentItem';
import { Button } from '#/src/components/Button';
import { Dropdown } from '#/src/components/Dropdown/Dropdown';
import { TextInput } from '#/src/components/TextInput';

interface ShareReportButtonProps {
  report?: ContentItem;
  className?: string;
}

export function ShareReportButton(props: ShareReportButtonProps) {
  const report = props.report;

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
      color={'secondary'}
      width={'[400px]'}
      className={'w-[400px]'}
      placement={'bottom right'}
      label={
        <>
          <UserPlusIcon className='h-4 w-4 mr-1' />
          Share report
        </>
      }
    >
      {!report?.published && (
        <div className='p-3 flex flex-col justify-start items-start'>
          <h4 className={'font-semibold'}>Publish to web</h4>
          <span className='text-sm my-2'>
            Generate a link to easily share the report with colleagues for effortless access.
          </span>
          <Button
            onClick={() => publishReport.mutate()}
            size='md'
            color='primary'
            className='mt-2'
            isLoading={publishReport.isLoading}
          >
            {publishReport.isLoading ? 'Publishing...' : 'Publish'}
          </Button>
        </div>
      )}
      {report?.published && (
        <div className='p-3'>
          <div className='flex items-center justify-between gap-x-6'>
            <span className='flex text-sm font-semibold gap-x-2 items-center'>
              This report is live
              <SparklesIcon className='inline-block h-5 w-5 -mt-2 text-primary-5' />
            </span>
            <CopyToClipboard text={url} onCopy={() => setCopied(true)}>
              <Button color={'primary'} onClick={() => publishReport.mutate()}>
                {copied ? 'Copied!' : 'Copy link'}
              </Button>
            </CopyToClipboard>
          </div>

          <TextInput className={'mt-3'} color={'neutral'} value={url} size={'small'} />

          <Button
            className={'mt-3'}
            onClick={() => unpublishReport.mutate()}
            size='md'
            color='default'
            isLoading={unpublishReport.isLoading}
          >
            {unpublishReport.isLoading ? 'Unpublishing...' : 'Unpublish'}
          </Button>
        </div>
      )}
    </Dropdown>
  );
}
