import React, { useCallback, useMemo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useUpdateContentItemDescriptionMutation } from '#/packages/content-item/queries/useContentItemMutation';
import { RichTextEditor } from '#/packages/ui/src/components/RichTextEditor';
import { ContentItem } from '../types';
import { useReportContext } from './ReportContextProvider';

export const ContentItemDescriptionInput: React.FC<{
  contentItem?: ContentItem;
  disabled?: boolean;
}> = ({ contentItem: savedContentItem, disabled }) => {
  const { isDraft, draftContentItem, setDraftContentItem } = useReportContext();
  const contentItem = useMemo(
    () => (isDraft ? draftContentItem : savedContentItem),
    [isDraft, draftContentItem, savedContentItem]
  );

  const analytics = useAnalytics();
  const updateDescription = useUpdateContentItemDescriptionMutation(contentItem?.id);

  const handleContentChange = useCallback(
    (content: string) => {
      if (isDraft) {
        setDraftContentItem(
          (prevContentItem) => ({ ...prevContentItem, description: content }) as ContentItem
        );
      } else {
        if (contentItem) {
          analytics.track('contentItem.updateDescription', contentItem);
        }
        updateDescription.mutate(content);
      }
    },
    [isDraft, setDraftContentItem, contentItem, analytics, updateDescription]
  );

  if (disabled && !contentItem?.description) {
    return null;
  }

  return (
    <RichTextEditor
      content={contentItem?.description || ''}
      setContent={handleContentChange}
      placeholder='Add description...'
      editorClassName='p-0 text-sm text-gray-600 cursor-text leading-6 [&>span]:!font-sans [&>span]:!text-sm [&>span]:!text-gray-500'
      disabled={disabled}
    />
  );
};
