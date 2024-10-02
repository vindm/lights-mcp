import {
  ClipboardDocumentCheckIcon,
  ClipboardDocumentIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import React, { useCallback } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Button, Dropdown, useCopyToClipboard } from '#/packages/ui';
import environmentConfig from '#/src/config/environmentConfig';
import {
  usePublishReportMutation,
  useUnpublishReportMutation
} from '#/src/queries/usePublishReportMutation';
import { ContentItem } from '#/src/types/ContentItem';
import { EyeClosedIcon } from '../icons/EyeClosed';

interface ShareReportButtonProps {
  report?: ContentItem;
  className?: string;
}

enum ShareActions {
  PUBLISH = 'publish',
  UNPUBLISH = 'unpublish'
}

const copyTextFn = (published?: boolean, publicKey?: string | null) => {
  if (!published || !publicKey) {
    return undefined;
  }

  const url = `${environmentConfig.domain}/${publicKey}`;
  const copyText = url.startsWith('https://') ? url : `https://${url}`;

  return copyText;
};

export const ShareReportButton: React.FC<ShareReportButtonProps> = ({ report }) => {
  const analytics = useAnalytics();
  const publishReport = usePublishReportMutation(report?.id);
  const unpublishReport = useUnpublishReportMutation(report?.id);

  const url = `${environmentConfig.domain}/${report?.publicKey}`;

  const handleCopy = useCallback(() => {
    if (report?.published) {
      fetch(`/api/og/${report?.publicKey}/${report?.updatedAt}`);
    }

    analytics.track('contentItem.copyLink');
  }, [analytics, report]);

  const { copy, isCopied, tip } = useCopyToClipboard({
    text: copyTextFn(report?.published, report?.publicKey),
    onCopy: () => handleCopy()
  });

  const handleMenuClick = useCallback(
    (action: ShareActions) => {
      if (action === ShareActions.PUBLISH && !report?.published) {
        publishReport.mutateAsync().then(({ publicKey, updatedAt, published }) => {
          fetch(`/api/og/${publicKey}/${updatedAt}`);
          analytics.track('contentItem.publish');
          const copyText = copyTextFn(published, publicKey);

          if (copyText) {
            copy(copyText);
          }
        });
      } else if (action === ShareActions.UNPUBLISH && report?.published) {
        unpublishReport.mutateAsync().then(() => {
          analytics.track('contentItem.unpublish');
        });
      }
    },
    [analytics, copy, publishReport, report?.published, unpublishReport]
  );

  return (
    <Dropdown
      size={'md'}
      color={report?.published ? 'secondary' : 'secondary'}
      weight={report?.published ? 'outline' : 'outline'}
      width={'400px'}
      placement={'bottom end'}
      label={report?.published ? 'Published' : 'Unpublished'}
      buttonProps={{ 'data-userflow-id': 'share-report' }}
      icon={report?.published ? EyeIcon : EyeClosedIcon}
      withChevron={false}
      tip={
        report?.published
          ? 'Anyone with the link can view this report (no login needed)'
          : 'This report is not published to the web (only people in your workspace can view)'
      }
    >
      {!report?.published && (
        <div className='p-4 flex flex-col justify-start items-start'>
          <h4 className={'font-semibold'}>Publish to web</h4>
          <span className='text-xs mt-2 mb-4'>
            Generate a link that allows people to access it without logging in.
          </span>
          <Button
            onClick={() => handleMenuClick(ShareActions.PUBLISH)}
            size='md'
            color='secondary'
            isLoading={publishReport.isPending}
            className='ml-auto'
          >
            {publishReport.isPending ? 'Publishing...' : 'Publish report'}
          </Button>
        </div>
      )}
      {report?.published && (
        <div className='p-4 flex flex-col justify-start items-start'>
          <h4 className={'font-semibold'}>This report is live</h4>
          <span className='text-xs mt-2 mb-4'>
            Anyone with the link can view this report, no login needed. Any updates made will be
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
            color='default'
            isLoading={unpublishReport.isPending}
          >
            {unpublishReport.isPending ? 'Unpublishing...' : 'Unpublish report'}
          </Button>
        </div>
      )}
    </Dropdown>
  );
};
