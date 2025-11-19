'use client';
import { ChatWithDataProvider } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { CopilotTypeProvider } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { CopilotChatGlobal } from '#/packages/ai-copilot/type/global/CopilotChatGlobal';
import { CopilotType } from '#/packages/ai-copilot/types';
import { useHistory } from '#/src/app/(dashboard)/(reporting)/research/useHistory';

export default function Page(props: { chatId?: string } = {}) {
  useHistory();

  return (
    <ChatWithDataProvider>
      <CopilotTypeProvider copilotType={CopilotType.GLOBAL}>
        <CopilotChatGlobal key={'CopilotChatGlobal'} chatId={props.chatId} />
      </CopilotTypeProvider>
    </ChatWithDataProvider>
  );
}
