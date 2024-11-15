import { differenceInCalendarDays, format } from 'date-fns';
import React from 'react';
import { IChat, IChatMessage } from '#/src/components/ChatWithData/types';

export const useChatsGroupedByDate = (chats: IChat[]) => {
  const now = new Date();
  const groupedByData: Record<string, IChatMessage[]> = chats.map((chat) => {
    let label;

    const dayDiff = differenceInCalendarDays(now, new Date(chat.updatedAt));

    if (dayDiff === 0) {
      label = 'Today';
    } else if (dayDiff === 1) {
      label = 'Yesterday';
    } else if (dayDiff < 8) {
      label = 'Previous 7 Days';
    } else if (dayDiff < 31) {
      label = 'Previous 30 Days';
    } else {
      label = format(new Date(chat.updatedAt), 'MMM');
    }

    return {
      value: chat.id,
      label: chat.title || 'Untitled Chat',
      group: label
    };
  });

  return groupedByData;
};
