'use client';

import React, { useEffect, useMemo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useUpdateContentItemNameMutation } from '#/packages/content-item/queries/useContentItemMutation';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { NameInput } from '#/packages/ui';
import { contentItemName } from '../utils';
import { useReportContext } from './ReportContextProvider';

export const ContentItemNameInput: React.FC<{
  contentItem?: ContentItem;
  disabled?: boolean;
}> = ({ contentItem: savedContentItem, disabled }) => {
  const { isDraft, draftContentItem, setDraftContentItem } = useReportContext();
  const contentItem = useMemo(
    () => (isDraft ? draftContentItem : savedContentItem),
    [isDraft, draftContentItem, savedContentItem]
  );

  const analytics = useAnalytics();
  const updateReportInfo = useUpdateContentItemNameMutation(contentItem?.id);

  useEffect(() => {
    document.title = [contentItemName(contentItem), 'Superads'].filter(Boolean).join(' | ');
  }, [contentItem]);

  const value = contentItem?.name?.trim();

  return (
    <NameInput
      value={value}
      disabled={disabled}
      autoFocus={Boolean(contentItem?.id)}
      placeholder={contentItemName(contentItem)}
      className={'text-2xl md:text-3xl'}
      onChange={(newValue) => {
        if (isDraft) {
          return setDraftContentItem(
            (prevContentItem) =>
              ({
                ...prevContentItem,
                name: newValue
              }) as ContentItem
          );
        } else {
          analytics.track('contentItem.updateName', contentItem);

          return updateReportInfo.mutateAsync({ name: newValue });
        }
      }}
      buttonProps={{
        iconProps: {
          className: 'w-5 h-5 mt-1.5'
        }
      }}
    />
  );
};
