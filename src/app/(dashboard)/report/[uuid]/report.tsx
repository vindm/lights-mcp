'use client';
import React, { useEffect } from 'react';
import ContentEditable, { ContentEditableEvent } from 'react-contenteditable';
import { Report } from '#/src/components/Report/Report';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { Skeleton, useDebouncedAsync } from '#/packages/ui';
import { ShareReportButton } from '#/src/components/Report/ShareReportButton';
import { AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { useContentItemQuery } from '#/src/queries/useContentItemQuery';
import {
  useUpdateContentItemSpecsMutation,
  useUpdateContentItemDescriptionMutation,
  useUpdateContentItemNameMutation
} from '#/src/queries/useContentItemMutation';

type PageProps = {
  params: {
    uuid: string;
  };
};

export function DashboardReport(props: PageProps) {
  const nameInputRef = React.useRef<HTMLInputElement>(null);

  const uuid = props.params.uuid;

  const { data: report, isError, error } = useContentItemQuery(uuid);

  const updateReportInfo = useUpdateContentItemNameMutation(uuid);
  const updateDescription = useUpdateContentItemDescriptionMutation(uuid);
  const updateData = useUpdateContentItemSpecsMutation(uuid);

  const isLoading = !report;
  const data = (
    !report?.specs || Array.isArray(report?.specs) ? {} : report?.specs
  ) as AdBreakdownModelValue;

  console.log('rep', report?.updatedAt);

  useEffect(() => {
    if (report?.id && document.activeElement != nameInputRef.current && report?.name == '') {
      nameInputRef.current?.focus();
    }
  }, [report?.id]);

  useEffect(() => {
    if (report?.name && nameInputRef.current) {
      nameInputRef.current.value = report.name;
    }
  }, [report?.name]);

  const debouncedNameOnChange = useDebouncedAsync(async (e: ContentEditableEvent) => {
    updateReportInfo.mutateAsync({ name: e.target.value });
  });
  const debouncedUpdateDescription = useDebouncedAsync(async (e: ContentEditableEvent) => {
    updateDescription.mutateAsync(e.target.value);
  });

  if (isError || error) {
    return (
      <div className='mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10'>
        <h1 className='text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none'>
          Report not found
        </h1>
      </div>
    );
  }

  console.log(data);

  return (
    <div key={uuid} className='relative'>
      <PageHeader
        title={
          <Skeleton active={isLoading}>
            <div className={'flex-1 max-w-full'}>
              <input
                className='flex-1 w-full bg-transparent text-2xl border-0 p-0 font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none focus:ring-0'
                ref={nameInputRef}
                placeholder={report?.name == '' ? 'Untitled' : undefined}
                onChange={debouncedNameOnChange}
                defaultValue={report?.name}
              />
            </div>
          </Skeleton>
        }
        subtitle={
          <Skeleton active={isLoading}>
            <ContentEditable
              html={report?.description || ''}
              placeholder={'Add description...'}
              onChange={debouncedUpdateDescription}
              className='outline-none [&>span]:!font-sans [&>span]:!text-sm [&>span]:!text-gray-500 cursor-text'
            />
          </Skeleton>
        }
        actions={
          <Skeleton active={isLoading}>
            <ShareReportButton report={report} />
          </Skeleton>
        }
      />

      <Report
        loading={isLoading}
        id={report?.id}
        updatedAt={report?.updatedAt}
        block={isLoading ? null : data}
        updateFunction={updateData.mutateAsync}
      />
    </div>
  );
}
