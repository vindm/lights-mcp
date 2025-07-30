import { ClipboardDocumentCheckIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline';
import React, { useCallback } from 'react';
import { useChatHistory } from '#/packages/ai-copilot/hooks/useChatHistory';
import {
  usePublishThreadMutation,
  useUnpublishThreadMutation
} from '#/packages/ai-copilot/hooks/usePublishThreadMutation';
import { useAnalytics } from '#/packages/analytics';
import { Button, Dropdown, DropdownProps, classNames, useCopyToClipboard } from '#/packages/ui';
import { config } from '#/src/config';

type ShareReportButtonProps = Omit<DropdownProps, 'children'> & { id: string };

enum ShareActions {
  PUBLISH = 'publish',
  UNPUBLISH = 'unpublish'
}

const copyTextFn = (published?: boolean, publicKey?: string | null) => {
  if (!published || !publicKey) {
    return undefined;
  }

  const url = `${config.domain}/shared_research/${publicKey}`;
  const copyText = url.startsWith('https://') ? url : `https://${url}`;

  return copyText;
};

export const ResearchShareButton: React.FC<ShareReportButtonProps> = ({ id, ...rest }) => {
  const { data: chat, isLoading } = useChatHistory(id);

  const analytics = useAnalytics();

  const publishReport = usePublishThreadMutation(id);
  const unpublishReport = useUnpublishThreadMutation(id);

  const publicKey = chat?.publicKey;
  const published = Boolean(publicKey);
  const textType = 'thread';

  const url = `${config.domain}/shared_research/${publicKey}`;

  const handleCopy = useCallback(() => {
    analytics.track('chat.copyLink', chat);
  }, [analytics, chat]);

  const { copy, isCopied, tip } = useCopyToClipboard({
    text: copyTextFn(published, publicKey),
    onCopy: () => handleCopy()
  });

  const handleMenuClick = useCallback(
    (action: ShareActions) => {
      if (action === ShareActions.PUBLISH && !published) {
        publishReport.mutateAsync();
      } else if (action === ShareActions.UNPUBLISH && published) {
        unpublishReport.mutateAsync();
      }
    },
    [published]
  );

  return (
    <Dropdown
      size={'md'}
      color={'white'}
      weight={'outline'}
      width={'400px'}
      placement={'bottom end'}
      label={published ? 'Published' : 'Unpublished'}
      icon={
        <div
          className={classNames(
            'w-3 h-3 my-0.5 rounded-full',
            published ? 'bg-constructive-600' : 'bg-gray-400'
          )}
        />
      }
      isLoading={isLoading || publishReport.isPending || unpublishReport.isPending}
      withChevron={false}
      tip={
        published
          ? {
              positionStrategy: 'fixed',
              title: `This ${textType} is published`,
              content: `Anyone with the link can view this ${textType} (no login needed)`
            }
          : {
              positionStrategy: 'fixed',
              title: `This ${textType} is not published`,
              content: `Only people in your workspace can view this ${textType} (login needed)`
            }
      }
      {...rest}
      buttonProps={{
        tipProps: {
          style: { maxWidth: '240px' }
        },
        ...(rest.buttonProps || {}),
        ...(rest.size !== 'xs' && {
          'data-userflow-id': 'share-report'
        })
      }}
    >
      {!published && (
        <div className='p-4 flex flex-col justify-start items-start'>
          <h4 className={'font-medium'}>Share to web</h4>
          <span className='text-xs mt-2 mb-4'>
            Create a sharable link to your {textType}. Only those with the link can access it — no
            login required.
          </span>
          <Button
            onClick={() => handleMenuClick(ShareActions.PUBLISH)}
            size='md'
            color='primary'
            isLoading={publishReport.isPending}
            className='ml-auto'
          >
            {publishReport.isPending ? 'Publishing...' : `Publish ${textType}`}
          </Button>
        </div>
      )}
      {published && (
        <div className='p-4 flex flex-col justify-start items-start'>
          <h4 className={'font-medium'}>This {textType} is live</h4>
          <span className='text-xs mt-2 mb-4'>
            Anyone with the link can view this {textType}, no login needed. Any updates made will be
            instantly reflected in the live version.
          </span>

          <Button
            className={'flex flex-row-reverse'}
            icon={isCopied ? ClipboardDocumentCheckIcon : ClipboardDocumentIcon}
            size={'md'}
            color={'neutral'}
            wFull
            tip={tip.title}
            tipProps={{ place: 'bottom' }}
            onClick={() => {
              copy();
            }}
          >
            <span className='truncate font-normal'>{url}</span>
          </Button>

          <Button
            className={'mt-3 ml-auto'}
            onClick={() => handleMenuClick(ShareActions.UNPUBLISH)}
            size='md'
            color='neutral'
            weight='outline'
            isLoading={unpublishReport.isPending}
          >
            {unpublishReport.isPending ? 'Unpublishing...' : `Unpublish ${textType}`}
          </Button>
        </div>
      )}
    </Dropdown>
  );
};
