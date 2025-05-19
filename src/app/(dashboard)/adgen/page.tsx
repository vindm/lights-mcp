'use client';

import { useQueryClient } from '@tanstack/react-query';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useLocalStorage } from '#/packages/ui';
import { AdgenChat } from '#/src/app/(dashboard)/adgen/AdgenChat';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default function Page() {
  const [activeBrandId, setActiveBrandId] = useLocalStorage<string | null>(
    'adgen_activeBrandId',
    null
  );
  const queryClient = useQueryClient();
  const [chatId, setChatId] = useState<string | null>(null);
  const [chatTitle, setChatTitle] = useState<string | null>(null);
  const [key, setKey] = useState(0);

  const pathname = usePathname();

  useEffect(() => {
    const match = pathname.match(/^\/adgen\/chats\/(.+)$/);
    if (match) {
      setChatId(match[1]);
    } else {
      setChatId(null);

      if (chatId) {
        // Re-mount chat component when navigating away from chat, to reset state
        setKey((key) => key + 1);
      }
    }
  }, [pathname, chatId, setChatId, setKey]);

  useEffect(() => {
    if (chatId) {
      const chats = queryClient.getQueryData(['adgen-chats']) as
        | Array<{ id: string; title: string }>
        | undefined;
      if (chats) {
        const chat = chats.find((chat) => chat.id === chatId);
        if (chat) {
          setChatTitle(chat.title);
        }
      }
    } else {
      setChatTitle(null);
    }
  }, [chatId, queryClient, setChatTitle]);

  return (
    <>
      <PageHeader title={chatTitle || 'Start a New Adgen Chat'} />
      <AdgenChat
        key={key}
        chatId={chatId}
        activeBrandId={activeBrandId}
        setActiveBrandId={setActiveBrandId}
      />
    </>
  );
}
