import React from 'react';
import { ResearchShareButton } from '#/packages/ai-copilot/components/research/ChatShareButton';
import { Badge, SidebarHeader, SidebarHeading } from '#/packages/ui';

const EmptyResearchChatHeader = () => {
  return (
    <div className={'flex items-center gap-4'}>
      <SidebarHeading data-test-id={'ask-ai-sidebar-heading'}>Research Agent</SidebarHeading>
      <Badge
        color={'neutral'}
        type={'rounded'}
        size={'sm'}
        className={'font-semibold shadow-none text-[11px] py-px px-1.5'}
      >
        Beta
      </Badge>
    </div>
  );
};

export const ResearchChatHeader = (props) => {
  const { chatId, chatTitle, shared, className } = props;

  return (
    <SidebarHeader className={className}>
      <div className={'w-full max-w-8xl m-auto'}>
        {chatId && chatTitle ? (
          <div className={'w-full flex items-center gap-4 justify-between'}>
            <SidebarHeading data-test-id={'ask-ai-sidebar-heading'}>{chatTitle}</SidebarHeading>
            {shared || !chatId ? null : (
              <ResearchShareButton
                id={chatId}
                buttonProps={{
                  noBorder: true,
                  className: 'bg-neutral-100 hover:bg-neutral-200 text-primary-800'
                }}
              />
            )}
          </div>
        ) : (
          <EmptyResearchChatHeader />
        )}
      </div>
    </SidebarHeader>
  );
};
