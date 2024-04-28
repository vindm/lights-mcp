import React from 'react';
import { AvatarInitials, Skeleton } from '#/packages/ui';
import { hashToId } from '#/src/utils/hashToId';

export const WorkspaceInfo = (props) => {
  const { workspace, isLoading } = props;
  const name = workspace?.name;
  const id = hashToId(workspace?.id);

  return (
    <div className={'flex flex-1 items-center gap-x-2.5 md:gap-x-4 truncate'}>
      <Skeleton active={isLoading}>
        <AvatarInitials id={id} size={'lg'} name={name} picture={workspace?.logo} />
      </Skeleton>
      <div className={'flex flex-col gap-y-0.5 truncate items-start'}>
        <Skeleton active={isLoading}>
          <span className={'font-semibold truncate max-w-full text-sm'}>
            {name || 'placeholder placeholder'}
          </span>
        </Skeleton>
        <Skeleton active={isLoading}>
          <span className={'text-xs text-gray-500 truncate max-w-full'}>
            {workspace?.website || ''}
          </span>
        </Skeleton>
      </div>
    </div>
  );
};
