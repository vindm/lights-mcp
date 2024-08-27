/* eslint-disable no-irregular-whitespace */
import { GlobeAltIcon, LinkIcon, LockClosedIcon, UsersIcon } from '@heroicons/react/24/outline';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { Button, Dropdown, DropdownMenu } from '#/packages/ui';
import { ButtonLoader } from '#/packages/ui/src/components/Button/ButtonLoader';
import { useAnalytics } from '#/src/app/analytics';
import environmentConfig from '#/src/config/environmentConfig';
import {
  usePublishReportMutation,
  useUnpublishReportMutation
} from '#/src/queries/usePublishReportMutation';
import { ContentItem } from '#/src/types/ContentItem';

interface ShareReportButtonProps {
  report?: ContentItem;
  className?: string;
}

enum ShareActions {
  PUBLISH = 'publish',
  UNPUBLISH = 'unpublish'
}

export const ShareReportButton: React.FC<ShareReportButtonProps> = ({ report }) => {
  const analytics = useAnalytics();
  const publishReport = usePublishReportMutation(report?.id);
  const unpublishReport = useUnpublishReportMutation(report?.id);
  const copyToClipboardButton = useRef<HTMLButtonElement>(null);

  const url = `${environmentConfig.domain}/${report?.publicKey}`;
  const currentUrl = `${environmentConfig.domain}/report/${report?.id}`;
  const finalUrl = report?.published ? url : currentUrl;
  const copyText = finalUrl.startsWith('https://') ? finalUrl : `https://${finalUrl}`;

  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (copied) {
      // set it back to default state after a while
      const timeout = setTimeout(() => {
        setCopied(false);
      }, 3000);

      return () => {
        clearTimeout(timeout);
      };
    }
  }, [copied]);

  const handleMenuClick = useCallback(
    (action: ShareActions) => {
      setOpen(false);

      if (action === ShareActions.PUBLISH && !report?.published) {
        publishReport.mutateAsync().then(({ publicKey, updatedAt }) => {
          fetch(`/api/og/${publicKey}/${updatedAt}`);
          analytics.track('contentItem.publish');
          copyToClipboardButton?.current?.click();
        });
      } else if (action === ShareActions.UNPUBLISH && report?.published) {
        setCopied(false);

        unpublishReport.mutateAsync().then(() => {
          analytics.track('contentItem.unpublish');
        });
      }
    },
    [analytics, publishReport, report?.published, unpublishReport]
  );

  const handleCopy = useCallback(() => {
    if (report?.published) {
      fetch(`/api/og/${report?.publicKey}/${report?.updatedAt}`);
    }

    setCopied(true);
    analytics.track('contentItem.copyLink');
  }, [analytics, report?.publicKey, report?.published, report?.updatedAt]);

  const menuOptions = useMemo(
    () => ({
      private: {
        id: 'private',
        'data-test-id': 'share-option-private',
        label: 'Restricted (only people in your workspace can view)',
        icon: LockClosedIcon,
        onClick: () => handleMenuClick(ShareActions.UNPUBLISH)
      },
      public: {
        id: 'public',
        'data-test-id': 'share-option-public',
        label: 'Anyone with the link can view (no login needed)',
        icon: GlobeAltIcon,
        onClick: () => handleMenuClick(ShareActions.PUBLISH)
      }
    }),
    [handleMenuClick]
  );

  const loader = <ButtonLoader className='text-black' />;

  const isPublishing = publishReport.isPending || unpublishReport.isPending;
  const currentMenuOption = report?.published ? menuOptions.public : menuOptions.private;

  return (
    <Dropdown
      size={'md'}
      color={'secondary'}
      weight={'outline'}
      width={'467px'}
      placement={'bottom end'}
      icon={report?.published ? GlobeAltIcon : LockClosedIcon}
      label={'Share report'}
      buttonProps={{ 'data-userflow-id': 'share-report' }}
      tip={
        report?.published
          ? 'Anyone with the link can view this report (no login needed)'
          : 'Only people in your workspace can view this report.'
      }
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          setCopied(false);
        }
      }}
    >
      <div className='p-4 flex flex-col justify-start items-start'>
        <h4 className={'font-semibold'}>Share report</h4>
        <span className='text-sm mt-2 mb-4'>
          Share this report with members of your workspace, or create a private link that your team
          or clients can access without login.
        </span>
        <div className='flex gap-2 flex-col w-full'>
          <span className='text-xs font-semibold'>Who can view this report?</span>
          <Dropdown
            icon={isPublishing ? loader : currentMenuOption.icon}
            label={currentMenuOption.label}
            buttonClassName='font-normal text-xs bg-gray-100'
            wFull
            open={open}
            onOpenChange={setOpen}
            buttonProps={{ 'data-test-id': 'share-button' }}
          >
            <DropdownMenu items={Object.values(menuOptions)} className='w-full' />
          </Dropdown>
          {report?.published ? (
            <span className='text-[11px] text-gray-500'>
              Any updates made will be reflected in the live version accessible via the shared URL.
            </span>
          ) : null}
        </div>
        <div className='flex flex-row gap-2 ml-auto mt-6'>
          <CopyToClipboard text={copyText} onCopy={handleCopy}>
            <Button ref={copyToClipboardButton} size='md' color='secondary' icon={LinkIcon}>
              {copied ? 'Copied!' : 'Copy link'}
            </Button>
          </CopyToClipboard>
        </div>
      </div>
    </Dropdown>
  );
};
