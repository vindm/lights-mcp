import { LockClosedIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { Button, RelativeTimeStamp } from '#/packages/ui';

export const ContentItemPublicTopBar = (props) => {
  const { contentItem } = props;
  const updatedAt = contentItem?.updatedAt ? Number(`${contentItem?.updatedAt}000`) : null;

  return (
    <div className={'flex gap-x-4 items-center whitespace-nowrap'}>
      <span className='text-xs text-gray-500 font-medium cursor-default'>
        {updatedAt ? (
          <>
            Edited <RelativeTimeStamp format={'helpers'} live time={updatedAt} suffix={'ago'} />
          </>
        ) : null}
      </span>
      <div className='flex flex-row gap-2'>
        <Button
          isStatic
          isActive
          size={'md'}
          color={'neutral'}
          weight={'ghost'}
          icon={LockClosedIcon}
          tip={
            <div className={'flex flex-col gap-y-1'}>
              <span className={'font-medium'}>Read-only mode</span>
              <p className={'max-w-full whitespace-break-spaces text-start'}>
                This is the published version of the{' '}
                {isFolderContentItem(contentItem) ? 'board' : 'report'}, and it is in read-only
                mode.
                <br />
                Any updates made here will not be saved.
              </p>
            </div>
          }
        >
          Read only
        </Button>
      </div>
    </div>
  );
};
