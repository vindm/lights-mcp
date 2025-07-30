'use client';
import React from 'react';
import { ChatWithDataProvider } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { CopilotTypeProvider } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { CopilotChatGlobal } from '#/packages/ai-copilot/type/global/CopilotChatGlobal';
import { CopilotType } from '#/packages/ai-copilot/types';

export default function Content(props: { chatId: string } = {}) {
  return (
    <ChatWithDataProvider>
      <CopilotTypeProvider copilotType={CopilotType.GLOBAL}>
        <CopilotChatGlobal key={props.chatId} chatId={props.chatId} />
      </CopilotTypeProvider>
    </ChatWithDataProvider>
  );
}
