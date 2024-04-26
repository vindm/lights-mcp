import React from 'react';
import { AvatarInitials, Skeleton, classNames } from '#/packages/ui';
import { Avatar } from '#/packages/ui/src/components/Avatar/AvatarInitials';
import { useMembersQuery } from '#/src/queries/useMembersQuery';
import { hashToId } from '#/src/utils/hashToId';

export const WorkspaceMembersStack = (props) => {
  const { workspace, isLoading, limit = 5 } = props;
  const { data: members, isLoading: isMemberLoading } = useMembersQuery(workspace?.id);

  console.log(members);

  return (
    <div className={'flex flex-1 items-center max-sm:flex-wrap max-sm:flex-reverse w-full'}>
      <div className={'flex relative items-center'}>
        {members
          ?.slice(0, limit)
          .map((user, i) => (
            <AvatarInitials
              id={hashToId(user.userId)}
              size={'md'}
              name={[user?.firstName, user?.lastName].filter(Boolean).join(' ') || user.email}
              className={classNames('border border-white', i > 0 ? '-ml-1' : '')}
            />
          ))}
        {isMemberLoading || isLoading
          ? new Array(3)
              .fill(0)
              .map((i) => (
                <Avatar
                  size={'md'}
                  Component={(props) => <Skeleton {...props} active />}
                  className={classNames('border border-white -ml-1')}
                />
              ))
          : null}
      </div>
      {members?.length - limit > 0 ? (
        <Avatar
          size={'md'}
          className={classNames('bg-white relative z-10 border border-grey-200 -ml-1')}
        >
          <span className={'text-[9px] font-medium'}>+{Math.min(99, members.length - limit)}</span>
        </Avatar>
      ) : null}
    </div>
  );
};
