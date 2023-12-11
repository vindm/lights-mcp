'use client';
import React, { useCallback, useEffect } from 'react';
import ContentEditable, { ContentEditableEvent } from 'react-contenteditable';
import {
  useGetContentItem,
  useUpdateContentItemDataMutation,
  useUpdateContentItemDescriptionMutation,
  useUpdateContentItemNameMutation
} from '#/src/api/contentItem';
import { ReportContent } from '#/src/components/Report/ReportContent';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { ShareReportButton } from '#/src/components/Report/ShareReportButton';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';

type PageProps = {
  params: {
    uuid: string;
  };
};
export default function Page(props: PageProps) {
  const uuid = props.params.uuid;

  const { data: report, isError, error } = useGetContentItem(uuid);
  const updateReportInfo = useUpdateContentItemNameMutation(uuid);
  const updateDescription = useUpdateContentItemDescriptionMutation(uuid);
  const updateData = useUpdateContentItemDataMutation(uuid);

  const h1 = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (report?.id && document.activeElement != h1.current && report?.name == '') {
      h1.current?.focus();
    }
  }, [report?.id]);

  const handleNameChange = useCallback(
    (e: ContentEditableEvent) => {
      updateReportInfo.mutateAsync({ name: e.target.value });
    },
    [updateReportInfo]
  );

  if (isError || error) {
    return (
      <div className='mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10'>
        <h1 className='text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none'>
          Report not found
        </h1>
      </div>
    );
  }

  const data = (
    !report?.data || Array.isArray(report?.data) ? {} : report?.data
  ) as AdBreakdownModelValue;

  const isLoading = !report;

  return (
    <div key={uuid} className='relative'>
      <PageHeader
        title={
          <Skeleton active={isLoading}>
            <div className={'flex-1 max-w-full'}>
              <input
                className='max-w-full flex-1 bg-transparent text-2xl border-0 p-0 font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none focus:ring-0'
                ref={h1}
                placeholder={report?.name == '' ? 'Untitled' : undefined}
                onChange={handleNameChange}
                defaultValue={report?.name}
              />
            </div>
          </Skeleton>
        }
        subtitle={
          <Skeleton active={isLoading}>
            <ContentEditable
              html={report?.description || ''}
              placeholder={'Type something...'}
              onChange={(e) => updateDescription.mutateAsync(e.target.value)}
              className='outline-none [&>span]:!font-sans [&>span]:!text-sm [&>span]:!text-gray-500'
            />
          </Skeleton>
        }
        actions={
          <Skeleton active={isLoading}>
            <ShareReportButton report={report} />
          </Skeleton>
        }
      />

      <ReportContent block={data} updateFunction={updateData.mutateAsync} />
    </div>
  );
}
