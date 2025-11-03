import React, { useCallback, useContext, useMemo, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useUpdateContentItemDescriptionMutation } from '#/packages/content-item/queries/useContentItemMutation';
import { RichTextEditor } from '#/packages/ui/src/components/RichTextEditor';
import { ContentItem } from '../types';
import { ReportContext, useReportContext } from './ReportContextProvider';

export const ContentItemDescriptionInput: React.FC<{
  contentItem?: ContentItem;
  disabled?: boolean;
}> = ({ contentItem: savedContentItem, disabled }) => {
  const reportContext = useContext(ReportContext);
  const isInReportContext = reportContext !== undefined && reportContext.type !== undefined;

  const {
    isDraft,
    draftContentItem,
    setDraftContentItem,
    pendingDescription,
    setPendingDescription
  } = useReportContext();
  const contentItem = useMemo(
    () => (isDraft ? draftContentItem : savedContentItem),
    [isDraft, draftContentItem, savedContentItem]
  );

  const [localPendingDescription, setLocalPendingDescription] = useState<string | null>(null);

  const analytics = useAnalytics();
  const updateDescription = useUpdateContentItemDescriptionMutation(contentItem?.id);

  const displayContent = useMemo(() => {
    if (isInReportContext && pendingDescription !== null) {
      return pendingDescription;
    }
    if (!isInReportContext && localPendingDescription !== null) {
      if (localPendingDescription === contentItem?.description) {
        return contentItem?.description || '';
      }
      return localPendingDescription;
    }
    return contentItem?.description || '';
  }, [isInReportContext, pendingDescription, localPendingDescription, contentItem?.description]);

  const handleContentChange = useCallback(
    (content: string) => {
      if (isDraft) {
        setDraftContentItem(
          (prevContentItem) => ({ ...prevContentItem, description: content }) as ContentItem
        );
      } else if (isInReportContext) {
        setPendingDescription(content);
      } else {
        if (content === contentItem?.description) {
          return;
        }
        setLocalPendingDescription(content);
        if (contentItem) {
          analytics.track('contentItem.updateDescription', contentItem);
        }
        updateDescription.mutate(content);
      }
    },
    [
      isDraft,
      isInReportContext,
      setDraftContentItem,
      setPendingDescription,
      contentItem,
      analytics,
      updateDescription
    ]
  );

  if (disabled && !displayContent) {
    return null;
  }

  return (
    <RichTextEditor
      content={displayContent || ''}
      setContent={handleContentChange}
      placeholder='Add description...'
      editorClassName='p-0 text-sm text-gray-600 cursor-text leading-6 [&>span]:!font-sans [&>span]:!text-sm [&>span]:!text-gray-500'
      disabled={disabled}
      debounceMs={isInReportContext || isDraft ? 0 : undefined}
    />
  );
};
