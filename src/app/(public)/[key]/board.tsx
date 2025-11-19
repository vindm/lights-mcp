'use client';

import { useSearchParams } from 'next/navigation';
import React from 'react';
import { AuthLoading } from '#/packages/authentication/components/AuthLoading';
import { ContentItemPublicBreadcrumbs } from '#/packages/content-item/components/ContentItemBreadcrumbs';
import { ContentItemPublicTopBar } from '#/packages/content-item/components/ContentItemPublicTopBar';
import { useContentItemByPublicKeyQuery } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import type { ContentItemByPublicKey } from '#/packages/content-item/types/ContentItem';
import { PUBLIC_CONTENT_SOURCE } from '#/packages/content-item/utils/utm';
import { classNames } from '#/packages/ui';
import { RichTextEditor } from '#/packages/ui/src/components/RichTextEditor';
import { Collection } from '#/src/components/Collection/Collection';

import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';
import { ReportProps } from '#/src/components/Report/Report';

export const PublicBoard = (props: { uuid: string; publicChildren: string[] }) => {
  const publicKey = props.uuid;

  const publicChildren = props.publicChildren;

  const searchParams = useSearchParams();
  const publicBoardKey = searchParams.get('pid');
  const noui = searchParams.get('noui');
  const disableUI = noui === '1';

  const { data, isLoading, isError, error } = useContentItemByPublicKeyQuery(publicKey);
  const { data: parentData } = useContentItemByPublicKeyQuery(publicBoardKey);

  if (isLoading) {
    return <AuthLoading />;
  }

  const { item: board } = (data || {}) as ContentItemByPublicKey;

  if (isError || error) {
    return (
      <div className='mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10'>
        <h1 className='text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none'>
          Board not found
        </h1>
      </div>
    );
  }

  const updatedAt = board?.updatedAt ? Number(`${board?.updatedAt}000`) : null;

  const reportComponent = (props?: Partial<ReportProps>) =>
    board ? (
      <Collection id={publicKey} publicChildren={publicChildren} publicMode={true} {...props} />
    ) : undefined;

  if (disableUI) {
    return (
      <PageMain
        key={publicKey}
        className={classNames(
          'p-4 lg:px-10 lg:pt-4 pb-6 mx-auto max-w-7xl !px-2 !py-0',
          disableUI ? '!py-4' : '!py-0'
        )}
      >
        <style global jsx>{`
          .intercom-lightweight-app {
            display: none;
          }
        `}</style>
        {reportComponent({ disableUI: true })}
      </PageMain>
    );
  }

  return (
    <PageMain
      key={publicKey}
      data-updated-at={updatedAt}
      className='p-4 lg:px-10 lg:pt-4 pb-6 mx-auto max-w-7xl min-h-[100vh]'
    >
      <PageHeader
        breadcrumbs={
          <div className={'flex items-center justify-between h-8 w-full'}>
            <ContentItemPublicBreadcrumbs
              contentItem={board}
              parentContentItem={parentData?.item}
              utmSource={PUBLIC_CONTENT_SOURCE}
              workspaceWhiteLabel={{
                name: data?.workspaceName,
                logo: data?.workspaceLogo
              }}
            />
            <ContentItemPublicTopBar contentItem={board} />
          </div>
        }
        title={board?.name || 'Untitled board'}
        subtitle={
          board?.description && board?.description !== '<br>' ? (
            <RichTextEditor
              content={board?.description || ''}
              setContent={() => undefined} // No-op since it's disabled
              disabled={true}
              editorClassName='p-0 text-sm text-gray-500'
            />
          ) : null
        }
      />
      {reportComponent()}
    </PageMain>
  );
};
