'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import ContentEditable, { ContentEditableEvent } from 'react-contenteditable';
import { SparklesIcon, UserPlusIcon } from '@heroicons/react/20/solid';
import {
  useGetContentItem,
  usePublishReportMutation,
  useUnpublishReportMutation,
  useUpdateContentItemDataMutation,
  useUpdateContentItemDescriptionMutation,
  useUpdateContentItemNameMutation
} from '#/src/api/contentItem';
import environmentConfig from '#/src/config/environmentConfig';
import { ContentItem } from '#/src/types/ContentItem';
import { ReportContent } from '#/src/components/Report/ReportContent';
import Dropdown from '#/src/components/Dropdown/Dropdown';
import { TextInput } from '#/src/components/TextInput/TextInput';
import Button from '#/src/components/Button';
import Loader from '#/src/components/Loader';
import { PageHeader } from '#/src/components/Page/PageHeader';

type PageProps = {
  params: {
    uuid: string;
  };
};
export default function Page(props: PageProps) {
  const h1 = React.useRef<HTMLInputElement>(null);

  const uuid = props.params.uuid;

  const { data: report, isLoading, isError, error } = useGetContentItem(uuid);
  const updateReportInfo = useUpdateContentItemNameMutation(uuid);
  const updateDescription = useUpdateContentItemDescriptionMutation(uuid);
  const updateData = useUpdateContentItemDataMutation(uuid);

  useEffect(() => {
    if (report?.id && document.activeElement != h1.current && report?.name == '') {
      h1.current?.focus();
    }
  }, [report?.id]);

  const nameOnChange = useCallback(
    (e: ContentEditableEvent) => {
      updateReportInfo.mutateAsync({ name: e.target.value });
    },
    [updateReportInfo]
  );

  if (isLoading) {
    return (
      <div className='h-screen mt-10'>
        <Loader />
      </div>
    );
  }

  if (isError || error) {
    return (
      <div className='mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10'>
        <h1 className='text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none'>
          Report not found
        </h1>
      </div>
    );
  }

  const data = !report?.data || Array.isArray(report?.data) ? {} : report?.data;

  return (
    <div key={uuid} className='relative'>
      <PageHeader
        title={
          <input
            className='flex-1 bg-transparent text-2xl border-0 p-0 font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none focus:ring-0'
            ref={h1}
            placeholder={report?.name == '' ? 'Untitled' : undefined}
            onChange={nameOnChange}
            defaultValue={report?.name}
          />
        }
        subtitle={
          <ContentEditable
            html={report?.description || ''}
            placeholder={'Type something...'}
            onChange={(e) => updateDescription.mutateAsync(e.target.value)}
            className='outline-none [&>span]:!font-sans [&>span]:!text-sm [&>span]:!text-gray-500'
          />
        }
        actions={report && <ShareReportButton report={report} />}
      />
      <ReportContent
        block={data}
        id={report.id}
        workspaceId={report.workspaceId}
        updateFunction={updateData.mutateAsync}
      />
    </div>
  );
}

interface ShareReportButtonProps {
  report: ContentItem;
  className?: string;
}

function ShareReportButton(props: ShareReportButtonProps) {
  const report = props.report;

  const publishReport = usePublishReportMutation(report.id);
  const unpublishReport = useUnpublishReportMutation(report.id);

  const url = environmentConfig.domain + '/' + report.publicKey;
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
      {!report.published && (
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
      {report.published && (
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
