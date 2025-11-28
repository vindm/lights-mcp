import { ClipboardDocumentCheckIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline';
import React, { useCallback } from 'react';
import { toast } from 'react-toastify';
import { useAnalytics } from '#/packages/analytics';
import { useContentItemQuery } from '#/packages/content-item/queries/useContentItemQuery';
import {
  usePublishReportMutation,
  useUnpublishReportMutation
} from '#/packages/content-item/queries/usePublishReportMutation';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { isFolderContentItem, isReportContentItem } from '#/packages/content-item/utils/type';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import {
  Button,
  Dropdown,
  DropdownProps,
  classNames,
  firstLetterUp,
  useCopyToClipboard
} from '#/packages/ui';
import { useCollectionItems } from '#/src/components/Collection/useCollectionItems';
import { config } from '#/src/config';
import { useNavigationDefender } from '#/src/libs/session/enhancers/NavigationDefender';
import { useReportContext } from './ReportContextProvider';

type ShareReportButtonProps = Omit<DropdownProps, 'children'> & { id: string };

enum ShareActions {
  PUBLISH = 'publish',
  UNPUBLISH = 'unpublish'
}

const copyTextFn = (published?: boolean, publicKey?: string | null) => {
  if (!published || !publicKey) {
    return undefined;
  }

  const url = `${config.domain}/${publicKey}`;
  const copyText = url.startsWith('https://') ? url : `https://${url}`;

  return copyText;
};

export const ContentItemShareButton: React.FC<ShareReportButtonProps> = ({ id, ...rest }) => {
  const { subscription } = useSubscription();
  const { data: contentItem, isLoading } = useContentItemQuery(id);
  const { published, publicKey, updatedAt, type, isFolder } = contentItem || {};

  const { items: preItems, getItemData } = useCollectionItems({ id });
  const items = preItems.map((i) => i[0]).filter((id) => isReportContentItem(getItemData(id)));
  const publicItemsInPublicBoardAmount = items.filter((id) => getItemData(id)?.published).length;
  const showPublicStatusDiff = published && publicItemsInPublicBoardAmount !== items.length;

  const analytics = useAnalytics();
  const publishReport = usePublishReportMutation(id);
  const unpublishReport = useUnpublishReportMutation(id);
  const isBoard = isFolderContentItem({ type, isFolder } as ContentItem);
  const textType = isBoard ? 'board' : 'report';
  const url = `${config.domain}/${publicKey}`;

  const { isBlocked, promptForNavigation } = useNavigationDefender();
  const { saveDataWithAnalytics } = useReportContext();

  const handleCopy = useCallback(() => {
    if (published) {
      fetch(`/api/og/${publicKey}/${updatedAt}`);
    }

    analytics.track('contentItem.copyLink', contentItem);
  }, [analytics, contentItem, publicKey, published, updatedAt]);

  const { copy, isCopied, tip } = useCopyToClipboard({
    text: copyTextFn(published, publicKey),
    onCopy: () => handleCopy()
  });

  const handleMenuClick = useCallback(
    (action: ShareActions) => {
      if (action === ShareActions.PUBLISH && !published) {
        const publishFn = () =>
          publishReport.mutateAsync().then(({ publicKey, updatedAt, published }) => {
            fetch(`/api/og/${publicKey}/${updatedAt}`);
            toast.success(`${firstLetterUp(textType)} published`);
            analytics.track('contentItem.publish', contentItem);
            const copyText = copyTextFn(published, publicKey);

            if (copyText) {
              copy(copyText);
            }
          });

        if (isBlocked) {
          promptForNavigation(null, {
            description: `You are trying to publish a report with unsaved changes. Please save it first.`,
            buttonText: 'Save and publish',
            onConfirm: () => {
              saveDataWithAnalytics({
                onSuccess: publishFn
              });
            },
            buttonProps: {
              color: 'primary'
            }
          });
          return;
        }

        publishFn();
      } else if (action === ShareActions.UNPUBLISH && published) {
        unpublishReport.mutateAsync().then(() => {
          toast.success(`${firstLetterUp(textType)} unpublished`);
          analytics.track('contentItem.unpublish', contentItem);
        });
      }
    },
    [analytics, contentItem, copy, publishReport, published, textType, unpublishReport]
  );

  const boardPublishDisabled = isBoard && !subscription?.paid;

  return (
    <Dropdown
      size={'md'}
      color={'white'}
      weight={'outline'}
      width={'400px'}
      placement={'bottom end'}
      label={published ? 'Published' : 'Unpublished'}
      disabled={boardPublishDisabled}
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
              content: `Anyone with the link can view this ${textType} (no login needed)${showPublicStatusDiff ? `.\nCurrently displaying ${publicItemsInPublicBoardAmount} of ${items.length} reports.\nPublish other reports to make them visible.` : ''}`
            }
          : boardPublishDisabled
            ? {
                positionStrategy: 'fixed',
                title: `Pro plan is required to publish boards`,
                content: `Only people in your workspace can view this board (login needed)`
              }
            : {
                positionStrategy: 'fixed',
                title: `This ${textType} is not published`,
                content: `Only people in your workspace can view this ${textType} (login needed)`
              }
      }
      {...rest}
      buttonProps={{
        noBorder: true,
        className: classNames(
          published
            ? 'bg-primary-100 hover:bg-primary-200 text-primary-800'
            : 'bg-neutral-100 hover:bg-neutral-200 text-primary-800',
          boardPublishDisabled && 'opacity-50 cursor-not-allowed'
        ),
        tipProps: {
          style: { maxWidth: '240px' }
        },
        isDisabled: boardPublishDisabled,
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
            {isBoard ? (
              <div className={'flex flex-col gap-1 mt-3'}>
                <span className={'font-medium'}>Please note:</span>
                <span>
                  Nested reports and boards existing at publication will become public, while new
                  elements created afterward will stay private.
                </span>
              </div>
            ) : null}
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
            {isBoard ? (
              <div className={'flex flex-col gap-1 mt-3'}>
                <span className={'font-medium'}>Please note:</span>
                <span>
                  Nested reports and boards existing at publication will become public, while new
                  elements created afterward will stay private.
                </span>
              </div>
            ) : null}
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
