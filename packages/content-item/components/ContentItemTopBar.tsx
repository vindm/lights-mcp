import React, { useContext } from 'react';
import { ActionsMenu } from '#/packages/content-item/components/ActionsMenu';
import { ContentItemShareButton } from '#/packages/content-item/components/ContentItemShareButton';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { Button, Skeleton, useComponentInitialized } from '#/packages/ui';
import { AISparkIcon } from '#/packages/ui/src/icons/AISparkIcon';
import { AICopilotContext } from '#/src/components/Page/PageLayout/PageLayout';
import { ContentItemExplicitSave } from './ContentItemExplicitSave';
import { ContentItem } from '../types';
import { useReportContext } from './ReportContextProvider';

export const ContentItemTopBar = ({
  contentItem,
  isLoading,
  undo,
  undoAvailable
}: {
  contentItem?: ContentItem;
  isLoading: boolean;
  undo?: () => void;
  undoAvailable?: boolean;
}) => {
  const { isDraft } = useReportContext();
  const inited = useComponentInitialized();
  const { isChatOpen, toggleChat } = useContext(AICopilotContext) || {};

  const withAICopilot = !isFolderContentItem(contentItem) && !isDraft;

  return inited ? (
    <div className={'flex gap-x-3 gap-y-2 items-center flex-wrap-reverse'}>
      <div className='flex gap-x-2 items-center'>
        <ContentItemExplicitSave contentItem={contentItem} />
        {!isDraft ? (
          <Skeleton active={isLoading}>
            {contentItem ? <ContentItemShareButton id={contentItem?.id} /> : null}
          </Skeleton>
        ) : null}

        <Skeleton active={isLoading}>
          {!isChatOpen && withAICopilot && (
            <Button
              color='primary'
              size='md'
              onClick={() => toggleChat?.(true)}
              className={'hidden sm:flex'}
              icon={AISparkIcon}
              data-userflow-id={'ask-ai'}
              data-test-id={'report-ask-ai'}
            >
              Ask AI
            </Button>
          )}
        </Skeleton>

        {contentItem && !isDraft ? (
          <ActionsMenu
            type={contentItem?.type}
            id={contentItem?.id}
            name={contentItem?.name}
            published={contentItem?.published}
            publicKey={contentItem?.publicKey}
            isFolder={isFolderContentItem(contentItem)}
            undo={undo}
            undoAvailable={undoAvailable}
          />
        ) : null}
      </div>
    </div>
  ) : null;
};
