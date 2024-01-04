'use client';
import React, { useCallback, useEffect, useRef } from 'react';
import ContentEditable, { ContentEditableEvent } from 'react-contenteditable';
import {
  useGetContentItem,
  useUpdateContentItemDataMutation,
  useUpdateContentItemDescriptionMutation,
  useUpdateContentItemNameMutation
} from '#/src/api/contentItem';
import { Report } from '#/src/components/Report/Report';
import { PageHeader } from '#/src/components/Page/PageHeader';
import useDebouncedAsync from '#/src/hooks/useDebouncedAsync';
import { ShareReportButton } from '#/src/components/Report/ShareReportButton';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import { ChartType } from '#/src/types/ChartType';
import { useRouter } from 'next/navigation';

type PageProps = {
  params: {
    uuid: string;
  };
  searchParams?: {
    chart?: ChartParams;
  };
};

enum ChartParams {
  bar = ChartType.BAR,
  line = ChartType.LINE,
  gallery = ChartType.GALLERY
}
export default function Page(props: PageProps) {
  const nameInputRef = React.useRef<HTMLInputElement>(null);

  const uuid = props.params.uuid;
  const chart =
    (props.searchParams?.chart && ChartParams[props.searchParams?.chart]) || ChartType.BAR;

  const router = useRouter();
  const handleChartChange = useCallback(
    (chart: ChartParams) => {
      router.replace(`/report/${uuid}?chart=${chart.toLowerCase()}`);
    },
    [uuid]
  );

  const { data: report, isError, error } = useGetContentItem(uuid);
  const updateReportInfo = useUpdateContentItemNameMutation(uuid);
  const updateDescription = useUpdateContentItemDescriptionMutation(uuid);
  const updateData = useUpdateContentItemDataMutation(uuid);

  const isLoading = !report;
  const data = (
    !report?.data || Array.isArray(report?.data) ? {} : report?.data
  ) as AdBreakdownModelValue;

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
        block={data}
        chart={chart}
        updateFunction={updateData.mutateAsync}
        onChartChange={handleChartChange}
      />
    </div>
  );
}
