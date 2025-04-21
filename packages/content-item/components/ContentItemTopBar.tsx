import { useQueryClient } from '@tanstack/react-query';
import React, { useContext } from 'react';
import { ActionsMenu } from '#/packages/content-item/components/ActionsMenu';
import { ContentItemShareButton } from '#/packages/content-item/components/ContentItemShareButton';
import { getContentItemQueryKey } from '#/packages/content-item/queries/useContentItemQuery';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import {
  Button,
  RelativeTimeStamp,
  Skeleton,
  Spinner,
  useComponentInitialized
} from '#/packages/ui';
import { AISparkIcon } from '#/packages/ui/src/icons/AISparkIcon';
import { AICopilotContext } from '#/src/components/Page/PageLayout/PageLayout';

export const ContentItemTopBar = (props) => {
  const { contentItem, isLoading, undo, undoAvailable } = props;

  const queryClient = useQueryClient();
  const isSaving = queryClient.isMutating({ mutationKey: getContentItemQueryKey(contentItem?.id) });
  const updatedAt = contentItem?.updatedAt ? Number(`${contentItem?.updatedAt}000`) : null;

  const inited = useComponentInitialized();
  const { isChatOpen, toggleChat } = useContext(AICopilotContext);

  const withAICopilot = !isFolderContentItem(contentItem);

  return inited ? (
    <div className={'flex gap-x-3 gap-y-2 items-center flex-wrap-reverse'}>
      {contentItem?.published ? (
        <span className='text-xs text-gray-500 font-medium cursor-default hidden sm:inline'>
          {isSaving ? (
            <div className={'flex items-center gap-x-1'}>
              <Spinner size={'xsmall'} /> Saving...
            </div>
          ) : updatedAt ? (
            <>
              Edited <RelativeTimeStamp time={updatedAt} format={'helpers'} live suffix={'ago'} />
            </>
          ) : null}
        </span>
      ) : null}

      <div className='flex gap-x-4'>
        <Skeleton active={isLoading}>
          {contentItem ? <ContentItemShareButton id={contentItem?.id} /> : null}
        </Skeleton>

        <Skeleton active={isLoading}>
          {!isChatOpen && withAICopilot && (
            <Button
              color='primary'
              size='md'
              onClick={() => toggleChat(true)}
              className={'hidden sm:flex'}
              icon={AISparkIcon}
              data-userflow-id={'ask-ai'}
              data-test-id={'report-ask-ai'}
            >
              Ask AI
            </Button>
          )}
        </Skeleton>

        {contentItem ? (
          <ActionsMenu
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
