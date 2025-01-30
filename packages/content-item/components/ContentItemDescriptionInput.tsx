import debounce from 'lodash/debounce';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import ContentEditable, { ContentEditableEvent } from 'react-contenteditable';
import { useAnalytics } from '#/packages/analytics';
import { useUpdateContentItemDescriptionMutation } from '#/packages/content-item/queries/useContentItemMutation';
import { ContentItem } from '../types';

export const ContentItemDescriptionInput: React.FC<{
  contentItem?: ContentItem;
  disabled?: boolean;
}> = ({ contentItem, disabled }) => {
  const analytics = useAnalytics();
  const updateDescription = useUpdateContentItemDescriptionMutation(contentItem?.id);

  const [value, setValue] = useState(contentItem?.description || '');
  const isEditing = useRef(false);

  const debouncedUpdateDescription = useRef(
    debounce((newValue) => {
      analytics.track('contentItem.updateDescription', contentItem);
      updateDescription.mutate(newValue, {
        onSettled: () => {
          isEditing.current = false;
        }
      });
    }, 500)
  ).current;

  const handleChange = useCallback((e: ContentEditableEvent) => {
    isEditing.current = true;
    setValue(e.target.value);
  }, []);

  useEffect(() => {
    if (!isEditing.current && value !== contentItem?.description) {
      setValue(contentItem?.description || '');
    }
  }, [contentItem?.description]);

  useEffect(() => {
    if (isEditing.current) {
      debouncedUpdateDescription(value);
    }

    return () => {
      debouncedUpdateDescription.cancel();
    };
  }, [value, debouncedUpdateDescription]);

  if (disabled && !value) {
    return null;
  }

  return (
    <ContentEditable
      disabled={disabled}
      html={value}
      placeholder={'Add description...'}
      onChange={handleChange}
      className='outline-none font-sans text-sm text-gray-600 cursor-text leading-6 [&>span]:!font-sans [&>span]:!text-sm [&>span]:!text-gray-500 '
    />
  );
};
