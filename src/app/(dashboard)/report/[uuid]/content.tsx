'use client';
import { useQueryClient } from '@tanstack/react-query';
import React, { ChangeEventHandler, useCallback, useEffect } from 'react';
import ContentEditable, { ContentEditableEvent } from 'react-contenteditable';
import {
  RelativeTimeStamp,
  Skeleton,
  Spinner,
  Tooltip,
  useDebouncedAsync,
  useWhyDidYouUpdate
} from '#/packages/ui';
import { useAnalytics } from '#/src/app/analytics';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { Report } from '#/src/components/Report/Report';
import { ShareReportButton } from '#/src/components/Report/ShareReportButton';
import {
  useUpdateContentItemDescriptionMutation,
  useUpdateContentItemNameMutation,
  useUpdateContentItemSpecsMutation
} from '#/src/queries/useContentItemMutation';
import { getContentItemQueryKey, useContentItemQuery } from '#/src/queries/useContentItemQuery';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ContentItem } from '#/src/types/ContentItem';

type PageProps = {
  params?: {
    uuid: string;
  };
};

export function DashboardReport(props: PageProps) {
  console.log('render DashboardReport');
  useWhyDidYouUpdate('DashboardReport', props);

  const nameInputRef = React.useRef<HTMLInputElement>(null);

  const uuid = props.params?.uuid;

  const { data: report, isError, error } = useContentItemQuery(uuid);

  const updateReportInfo = useUpdateContentItemNameMutation(uuid);
  const updateDescription = useUpdateContentItemDescriptionMutation(uuid);
  const updateData = useUpdateContentItemSpecsMutation(uuid);
  const analytics = useAnalytics();

  const isLoading = !report;
  const data = (
    !report?.specs || Array.isArray(report?.specs) ? {} : report?.specs
  ) as AdBreakdownSpecs;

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

  const debouncedNameOnChange = useDebouncedAsync(
    useCallback(
      async (e: ContentEditableEvent) => {
        analytics.track('contentItem.updateName');
        updateReportInfo.mutate({ name: e.target.value });
      },
      [updateReportInfo.mutate]
    )
  );
  const debouncedUpdateDescription = useDebouncedAsync(
    useCallback(
      async (e: ContentEditableEvent) => {
        analytics.track('contentItem.updateDescription');
        updateDescription.mutate(e.target.value);
      },
      [updateDescription.mutate]
    )
  );
  const updateDataWithAnalytics = useCallback(
    (data: AdBreakdownSpecs) =>
      updateData.mutateAsync(data).then(() => {
        analytics.track('contentItem.updateData');
      }),
    [updateData.mutateAsync]
  );

  if (isError || error) {
    return (
      <div className={'flex w-full h-full items-center justify-center'}>
        <h1 className='text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none'>
          Report not found
        </h1>
      </div>
    );
  }

  return (
    <DashboardReportContent
      isLoading={isLoading}
      report={report}
      nameInputRef={nameInputRef}
      onNameChange={debouncedNameOnChange}
      onDescriptionChange={debouncedUpdateDescription}
      data={data}
      updateFunction={updateDataWithAnalytics}
    />
  );
}

export function DashboardReportContent(props: {
  isLoading: boolean;
  report?: ContentItem;
  nameInputRef?: React.RefObject<HTMLInputElement>;
  onNameChange?: ChangeEventHandler<HTMLInputElement>;
  onDescriptionChange?: (event: ContentEditableEvent) => void;
  data?: AdBreakdownSpecs;
  updateFunction?: (data: AdBreakdownSpecs) => void;
}) {
  const {
    isLoading,
    report,
    nameInputRef,
    onNameChange,
    onDescriptionChange,
    data,
    updateFunction
  } = props;

  console.log('render DashboardReportContent');
  useWhyDidYouUpdate('DashboardReportContent', props);

  const queryClient = useQueryClient();
  const isSaving = queryClient.isMutating({ mutationKey: getContentItemQueryKey(report?.id) });

  const updatedAt = report?.updatedAt ? Number(`${report?.updatedAt}000`) : null;

  return (
    <div className='relative'>
      <PageHeader
        title={
          <Skeleton active={isLoading} width={'250px'}>
            <div className={'flex-1 max-w-full'}>
              <input
                className='flex-1 w-full bg-transparent text-2xl md:text-3xl lg:text-4xl border-0 p-0 font-bold leading-none tracking-tight text-gray-900 outline-none focus:ring-0 truncate'
                ref={nameInputRef}
                placeholder={report?.name == '' ? 'Untitled' : undefined}
                onChange={onNameChange}
                defaultValue={report?.name}
              />
            </div>
          </Skeleton>
        }
        subtitle={
          <Skeleton active={isLoading} width={'400px'}>
            <ContentEditable
              html={report?.description || ''}
              placeholder={'Add description...'}
              onChange={onDescriptionChange}
              className='outline-none [&>span]:!font-sans [&>span]:!text-sm [&>span]:!text-gray-500 cursor-text leading-6'
            />
          </Skeleton>
        }
        actions={
          <div
            className={'flex gap-x-4 items-center'}
            data-tooltip-id={report?.published ? 'live-report-badge' : ''}
          >
            {report?.published ? (
              <>
                <span className='text-xs text-gray-500 font-medium cursor-default hidden sm:inline'>
                  {isSaving ? (
                    <div className={'flex items-center gap-x-1'}>
                      <Spinner size={'xsmall'} /> Saving...
                    </div>
                  ) : updatedAt ? (
                    <>
                      Edited{' '}
                      <RelativeTimeStamp time={updatedAt} format={'helpers'} live suffix={'ago'} />
                    </>
                  ) : null}
                </span>
                <Tooltip id={'live-report-badge'}>
                  <div className={'space-y-1'}>
                    <span className={'font-semibold'}>This report is live.</span>
                    <p>
                      Any updates made to it will be reflected in the published version accessible
                      via the shared URL. Be mindful of changes as they will directly impact viewers
                      accessing the report.
                    </p>
                  </div>
                </Tooltip>
              </>
            ) : null}

            <Skeleton active={isLoading}>
              <ShareReportButton report={report} />
            </Skeleton>
          </div>
        }
      />

      <Report
        key={report?.id}
        id={report?.id as ContentItem['id']}
        loading={isLoading}
        block={isLoading ? undefined : data}
        updateFunction={updateFunction}
      />
    </div>
  );
}
