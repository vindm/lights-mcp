'use client';

import { useSearchParams } from 'next/navigation';
import React from 'react';
import { ContentItemPublicBreadcrumbs } from '#/packages/content-items/components/ContentItemBreadcrumbs';
import { ContentItemPublicTopBar } from '#/packages/content-items/components/ContentItemPublicTopBar';
import { useContentItemByPublicKeyQuery } from '#/packages/content-items/queries/useContentItemByPublicKeyQuery';
import type {
  ContentItem,
  ContentItemByPublicKey
} from '#/packages/content-items/types/ContentItem';
import { AuthLoading } from '#/src/components/auth/AuthLoading';
import { Collection } from '#/src/components/Collection/Collection';
import { CollectionDescription } from '#/src/components/Collection/CollectionDescription';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';
import { ReportProps } from '#/src/components/Report/Report';

export const PublicBoard = (props: {
  params: { key: ContentItem['publicKey'] };
  publicChildren: string[];
}) => {
  const publicKey = props.params.key as string;

  const publicChildren = props.publicChildren;

  const searchParams = useSearchParams();
  const noui = searchParams.get('noui');
  const disableUI = noui === '1';

  const { data, isLoading, isError, error } = useContentItemByPublicKeyQuery(publicKey);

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
      <PageMain key={publicKey} className='mx-auto max-w-7xl !px-2 !py-0'>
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
      className='mx-auto max-w-7xl min-h-[100vh]'
    >
      <PageHeader
        breadcrumbs={
          <div className={'flex items-center justify-between h-8'}>
            <ContentItemPublicBreadcrumbs contentItem={board} />
            <ContentItemPublicTopBar contentItem={board} />
          </div>
        }
        title={board?.name}
        subtitle={
          <CollectionDescription
            description={board?.description}
            children={board?.children}
            publicChildren={publicChildren}
          />
        }
      />
      {reportComponent()}
    </PageMain>
  );
};
