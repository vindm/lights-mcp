'use client';

import { format, isThisMonth, isThisWeek, isThisYear, isToday, isYesterday } from 'date-fns';
import React, { Fragment, useEffect, useRef } from 'react';
import { classNames } from '#/packages/ui';
import { useHistory } from '#/src/app/(dashboard)/(reporting)/research/useHistory';
import { Chat } from '#/src/app/(dashboard)/adgen/types';
import MenuItem from '#/src/components/Page/MenuItem';

export const ResearchContentItems = (props) => {
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useHistory();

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
    <div className={classNames('flex flex-col flex-grow-0 w-full', props.className)}>
      <ul role='list' className='flex flex-col gap-1 w-full'>
        {isLoading ? (
          <li className='text-sm text-gray-500 px-2'>Loading chats...</li>
        ) : allChats.length === 0 ? (
          <li className='text-sm text-gray-500 px-2'>No chats yet</li>
        ) : (
          Object.entries(groupedChats).map(([label, chats]) => (
            <Fragment key={label}>
              <h6 className='text-xs text-gray-400 px-2 pt-2 pb-2 sticky top-0 bg-secondary-50'>
                {label}
              </h6>
              {chats.map((chat) => (
                <MenuItem
                  key={chat.id}
                  current={props.chatId === chat.id}
                  name={chat.title || 'Untitled chat'}
                  onClick={() => {
                    props.selectChat(chat.id);

                    const url = new URL(window.location.href);

                    url.pathname = `/research/${chat.id}`;
                    window.history.pushState(null, '', url);
                  }}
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
