'use client';

import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useUpdateContentItemNameMutation } from '#/packages/content-item/queries/useContentItemMutation';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { NameInput } from '#/packages/ui';
import { contentItemName } from '../utils';
import { ReportContext, useReportContext } from './ReportContextProvider';

export const ContentItemNameInput: React.FC<{
  contentItem?: ContentItem;
  disabled?: boolean;
}> = ({ contentItem: savedContentItem, disabled }) => {
  const reportContext = useContext(ReportContext);
  const isInReportContext = reportContext !== undefined && reportContext.type !== undefined;

  const { isDraft, draftContentItem, setDraftContentItem, pendingName, setPendingName } =
    useReportContext();
  const contentItem = useMemo(
    () => (isDraft ? draftContentItem : savedContentItem),
    [isDraft, draftContentItem, savedContentItem]
  );

  const [localPendingName, setLocalPendingName] = useState<string | null>(null);

  const analytics = useAnalytics();
  const updateReportInfo = useUpdateContentItemNameMutation(contentItem?.id);

  useEffect(() => {
    document.title = [contentItemName(contentItem), 'Superads'].filter(Boolean).join(' | ');
  }, [contentItem]);

  const displayValue = useMemo(() => {
    if (isInReportContext && pendingName !== null && pendingName !== undefined) {
      return pendingName.trim();
    }
    if (!isInReportContext && localPendingName !== null) {
      if (localPendingName === contentItem?.name) {
        return contentItem?.name?.trim();
      }
      return localPendingName.trim();
    }
    return contentItem?.name?.trim();
  }, [isInReportContext, pendingName, localPendingName, contentItem?.name]);

  return (
    <NameInput
      value={displayValue}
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
        } else if (isInReportContext) {
          return setPendingName(newValue);
        } else {
          if (newValue === contentItem?.name) {
            return;
          }
          setLocalPendingName(newValue);
          if (contentItem) {
            analytics.track('contentItem.updateName', contentItem);
          }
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
