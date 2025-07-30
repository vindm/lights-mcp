'use client';
import { ParentSize } from '@visx/responsive';
import React from 'react';
import { ChatWithDataProvider } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { CopilotTypeProvider } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { CopilotChatGlobal } from '#/packages/ai-copilot/type/global/CopilotChatGlobal';
import { CopilotType } from '#/packages/ai-copilot/types';

export default function Content(props: { chatId: string; shared?: boolean } = {}) {
  return (
    <ChatWithDataProvider shared={props.shared}>
      <CopilotTypeProvider copilotType={CopilotType.GLOBAL}>
        <ParentSize className={'flex flex-col flex-grow flex-1 w-full transition-all h-screen'}>
          {(parent) => (
            <CopilotChatGlobal chatId={props.chatId} width={parent.width} height={parent.height} />
          )}
        </ParentSize>
      </CopilotTypeProvider>
    </ChatWithDataProvider>
  );
}
