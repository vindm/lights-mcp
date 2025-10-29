'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { format, isThisMonth, isThisWeek, isThisYear, isToday, isYesterday } from 'date-fns';
import React, { Fragment, useEffect, useRef } from 'react';
import { Chat } from '#/src/app/(dashboard)/adgen/types';
import MenuItem from '#/src/components/Page/MenuItem';
import backendHttpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export const MenuContentItems: React.FC = () => {
  return (
    <div
      className='flex flex-1 flex-col overflow-y-auto scrollbar px-2.5 pb-6'
      data-userflow-id='sidebar-reports'
      style={{ scrollbarGutter: 'stable' }}
    >
      <ResearchContentItems />
    </div>
  );
};

const PAGE_SIZE = 30;

export const ResearchContentItems = () => {
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const workspaceId = useWorkspaceId();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useInfiniteQuery<
    Chat[],
    Error
  >({
    queryKey: ['global-chats', workspaceId],
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === PAGE_SIZE ? allPages.flat().length : undefined,
    queryFn: ({ pageParam = 0, queryKey }) =>
      backendHttpClient.get(
        `/adgen/copilot/chats/workspace/${queryKey[1]}?limit=${PAGE_SIZE}&offset=${pageParam}`
      )
  });

  // 👇 Observe the loader at the bottom to trigger fetching next page
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: '100px' }
    );

    const el = loaderRef.current;

    if (el) observer.observe(el);

    return () => el && observer.unobserve(el);
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const allChats = data?.pages.flat().filter((c) => c.title !== 'Untitled chat') ?? [];
  const groupedChats = groupChatsByDate(allChats);

  return (
    <div className={'flex flex-col flex-grow-0'}>
      <ul role='list' className='flex flex-col gap-1'>
        {isLoading ? (
          <li className='text-sm text-gray-500 px-2'>Loading chats...</li>
        ) : allChats.length === 0 ? (
          <li className='text-sm text-gray-500 px-2'>No chats yet</li>
        ) : (
          Object.entries(groupedChats).map(([label, chats]) => (
            <Fragment key={label}>
              <h6 className='text-xs text-gray-400 px-2 pt-4 first:pt-0 pb-2 sticky top-0 bg-secondary-100'>
                {label}
              </h6>
              {chats.map((chat) => (
                <MenuItem
                  key={chat.id}
                  buttonClassName={'py-2'}
                  // icon={ChatBubbleLeftEllipsisIcon}
                  name={chat.title || 'Untitled chat'}
                  href={`/research/${chat.id}`}
                />
              ))}
            </Fragment>
          ))
        )}
      </ul>

      {/* 👇 Invisible element that triggers loading more when visible */}
      {hasNextPage && (
        <div ref={loaderRef} className='h-8 w-full text-center text-xs text-gray-400 py-4'>
          {isFetchingNextPage ? 'Loading more…' : ''}
        </div>
      )}
    </div>
  );
};

function groupChatsByDate(chats: Chat[]) {
  const groups: Record<string, Chat[]> = {};

  chats.forEach((chat) => {
    const date = new Date(chat.created_at!);
    let key = '';

    if (isToday(date)) key = 'Today';
    else if (isYesterday(date)) key = 'Yesterday';
    else if (isThisWeek(date)) key = 'This Week';
    else if (isThisMonth(date)) key = 'This Month';
    else if (isThisYear(date)) key = format(date, 'MMMM');
    else key = format(date, 'MMMM, yyyy');

    if (!groups[key]) groups[key] = [];
    groups[key].push(chat);
  });

  return groups;
}
