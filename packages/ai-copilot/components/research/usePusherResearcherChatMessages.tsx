import { useEffect } from 'react';
import pusher from '#/src/libs/pusher/pusher';

export const usePusherChatMessages = (props: { chatId?: string; handleEvent }) => {
  const { chatId, streamResponse } = props;

  useEffect(() => {
    if (!chatId) {
      return;
    }

    const channelName = `researcher.chat.${chatId}`;

    const channel = pusher.subscribe(channelName);
    channel.bind('researcher_event', streamResponse);

    return () => {
      channel.unbind('researcher_event', streamResponse);
      pusher.unsubscribe(channelName);
    };
  }, [chatId, streamResponse]);
};
