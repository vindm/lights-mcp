'use client';

import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import React, { useMemo } from 'react';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { contentItemName, isFolderContentItem } from '#/packages/content-item/utils/type';
import { PUBLIC_CONTENT_SOURCE } from '#/packages/content-item/utils/utm';
import {
  AvatarInitials,
  Breadcrumb,
  BreadcrumbProps,
  Breadcrumbs,
  Dropdown,
  DropdownMenu,
  classNames
} from '#/packages/ui';
import { SuperAdsIcon } from '#/packages/ui/src/icons/SuperAdsIcon';
import { NavButton } from '#/src/components/NavButton';
import { Logo } from '#/src/components/Page/Logo/Logo';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { findParentPath } from '../utils';

type ContentItemBreadcrumbType = Pick<ContentItem, 'id' | 'name' | 'isFolder' | 'type'>;

const ContentItemBreadcrumb: React.FC<
  BreadcrumbProps & ContentItemBreadcrumbType & { disableURL?: boolean; href?: string }
> = ({ id, name, isFolder, type, disableURL, href, ...rest }) => {
  const finalHref = href || `/${isFolder ? 'board' : 'report'}/${id}`;

  return (
    <Breadcrumb
      {...(!disableURL && { href: finalHref })}
      className={disableURL ? '[&>*]:text-gray-700' : ''}
      {...rest}
    >
      {contentItemName({ name, isFolder, type })}
    </Breadcrumb>
  );
};

export const ContentItemBreadcrumbs: React.FC<{ id?: string; withLogo?: boolean }> = ({
  id,
  withLogo
}) => {
  const { contentItems } = useContentItems();

  const foundPath = useMemo(() => {
    if (id) {
      const path = [...findParentPath(id, contentItems), id];

      return path
        .map((id) => {
          const item = contentItems.find((i) => i.id === id);
          const isFolder = isFolderContentItem(item);

          return id ? { id, isFolder, name: item?.name } : null;
        })
        .filter((item): item is ContentItemBreadcrumbType => item !== null);
    }
  }, [id, contentItems]);

  if (!id) {
    return null;
  }

  const itemsExceptLast = foundPath?.slice(0, -1);
  const sumLength = itemsExceptLast?.reduce((sum, item) => sum + item.name.length, 0);
  const lastItem = foundPath?.[foundPath?.length - 1];

  return (
    <Breadcrumbs className={'h-8'}>
      <Breadcrumb href={'/'}>
        {withLogo ? (
          <Logo
            className={'transition-all opacity-75 hover:opacity-100 -mt-1'}
            width={20}
            withBeta={false}
            withLink={false}
            disableBy
          />
        ) : (
          'Home'
        )}
      </Breadcrumb>
      {sumLength && sumLength > 100 ? (
        <>
          <Breadcrumb chevronRight>
            <Dropdown
              size={'sm'}
              type={'menu'}
              color={'neutral'}
              weight={'ghost'}
              buttonProps={{
                flex: true,
                noBorder: true,
                'data-testid': 'board-action-button',
                className: 'flex items-center p-0.5 text-gray-500'
              }}
              icon={EllipsisHorizontalIcon}
            >
              <DropdownMenu
                items={itemsExceptLast?.map(({ id, name, isFolder }) => ({
                  id,
                  label: (
                    <NavButton
                      to={`/${isFolder ? 'board' : 'report'}/${id}`}
                      className={'truncate max-w-96 min-w-full text-left p-0'}
                    >
                      {name}
                    </NavButton>
                  )
                }))}
              />
            </Dropdown>
          </Breadcrumb>
          {lastItem && (
            <ContentItemBreadcrumb
              key={lastItem.id}
              type={lastItem.type}
              id={lastItem.id}
              name={lastItem.name}
              isFolder={lastItem.isFolder}
              disableURL
            />
          )}
        </>
      ) : (
        foundPath?.map(({ id, name, isFolder, type }, idx) => (
          <ContentItemBreadcrumb
            key={id}
            id={id}
            name={name}
            type={type}
            isFolder={isFolder}
            disableURL={idx === foundPath.length - 1}
          />
        ))
      )}
    </Breadcrumbs>
  );
};

export const ContentItemPublicBreadcrumbs: React.FC<{
  contentItem?: ContentItem;
  parentContentItem?: ContentItem;
  utmSource?: string;
  workspaceWhiteLabel?: {
    name?: string;
    logo?: string;
  };
}> = (props) => {
  const [workspace] = useWorkspace();
  const {
    contentItem,
    parentContentItem,
    utmSource = PUBLIC_CONTENT_SOURCE,
    workspaceWhiteLabel
  } = props;

  return (
    <Breadcrumbs>
      <Breadcrumb
        href={
          workspaceWhiteLabel?.name
            ? undefined
            : workspace
              ? `/`
              : `https://superads.ai?utm_from=${utmSource}`
        }
        target={workspace ? '_self' : '_blank'}
        chevronRight={Boolean(workspaceWhiteLabel?.name)}
      >
        <div className={'flex items-center gap-x-1.5'}>
          {workspaceWhiteLabel?.name ? (
            <AvatarInitials
              id={200}
              size={'sm'}
              name={workspaceWhiteLabel?.name}
              picture={workspaceWhiteLabel?.logo}
              className='rounded'
            />
          ) : (
            <SuperAdsIcon size={'md'} className='mb-0.5' withBg />
          )}
          <span
            className={classNames(
              Boolean(workspaceWhiteLabel?.name) &&
                'text-xs text-gray-500 whitespace-nowrap font-medium transition-colors max-w-96 truncate cursor-default'
            )}
          >
            {workspaceWhiteLabel?.name || 'Superads'}
          </span>
        </div>
      </Breadcrumb>
      {parentContentItem && parentContentItem.publicKey ? (
        <ContentItemBreadcrumb
          key={parentContentItem.publicKey}
          id={parentContentItem.publicKey}
          href={parentContentItem.publicKey}
          name={parentContentItem.name}
          type={parentContentItem.type}
          isFolder={isFolderContentItem(parentContentItem)}
        />
      ) : null}

      {contentItem && contentItem.publicKey ? (
        <ContentItemBreadcrumb
          key={contentItem.publicKey}
          id={contentItem.publicKey}
          name={contentItem.name}
          type={contentItem.type}
          isFolder={isFolderContentItem(contentItem)}
          disableURL
        />
      ) : null}
    </Breadcrumbs>
  );
};
