'use client';

import { ChatBubbleLeftEllipsisIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useQuery } from '@tanstack/react-query';
import { Chat } from '#/src/app/(dashboard)/adgen/types';
import MenuItem from '#/src/components/Page/MenuItem';

export const AdgenSidebarMenu = () => {
  const { data: chats, isLoading } = useQuery<Partial<Chat>[]>({
    queryKey: ['adgen-chats'],
    queryFn: async () => {
      const response = await fetch('/api/adgen/chats');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    }
  });

  return (
    <>
      <nav className='flex flex-1 flex-col overflow-y-auto'>
        <ul className='space-y-1 flex grow flex-col gap-2 mx-6'>
          <h6 className='text-xs font-semibold leading-6 text-gray-500'>Your AdGen Chats</h6>
          <ul role='list' className='space-y-1 flex flex-col gap-2'>
            {isLoading ? (
              <li className='text-sm text-gray-500'>Loading chats...</li>
            ) : (
              <>
                <MenuItem key='new-chat' icon={PlusIcon} name='New Chat' href='/adgen' />
                {chats && chats.length > 0 ? (
                  chats.map((chat) => (
                    <MenuItem
                      key={chat.id}
                      icon={ChatBubbleLeftEllipsisIcon}
                      name={chat.title!}
                      href={`/adgen/chats/${chat.id}`}
                    />
                  ))
                ) : (
                  <li className='text-sm text-gray-500'>No chats yet</li>
                )}
              </>
            )}
          </ul>
        </ul>
      </nav>
    </>
  );
};
