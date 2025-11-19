import React from 'react';
import { ResearchShareButton } from '#/packages/ai-copilot/components/research/ChatShareButton';
import { Breadcrumb, Breadcrumbs } from '#/packages/ui';

export const ChatHeader = (props) => {
  const { chatId, chatTitle, shared, className, isHistoryShown } = props;

  return (
    <div className={className}>
      <div className={'w-full max-w-8xl m-auto'}>
        {chatId && chatTitle ? (
          <div className={'w-full flex items-center gap-4 justify-between'}>
            <div className={'flex items-center gap-2'}>
              <Breadcrumbs className={'h-8'}>
                {isHistoryShown ? null : <Breadcrumb chevronRight></Breadcrumb>}
                <Breadcrumb>{chatTitle}</Breadcrumb>
              </Breadcrumbs>
            </div>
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
        ) : null}
      </div>
    </div>
  );
};
