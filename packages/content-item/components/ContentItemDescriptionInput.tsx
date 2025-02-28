import debounce from 'lodash/debounce';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import ContentEditable, { ContentEditableEvent } from 'react-contenteditable';
import sanitizeHtml from 'sanitize-html';
import { useAnalytics } from '#/packages/analytics';
import { useUpdateContentItemDescriptionMutation } from '#/packages/content-item/queries/useContentItemMutation';
import { ContentItem } from '../types';

const sanitizeConfig = {
  allowedTags: ['b', 'i', 'em', 'strong', 'a'],
  allowedAttributes: {
    a: ['href']
  }
};

export const ContentItemDescriptionInput: React.FC<{
  contentItem?: ContentItem;
  disabled?: boolean;
}> = ({ contentItem, disabled }) => {
  const analytics = useAnalytics();
  const updateDescription = useUpdateContentItemDescriptionMutation(contentItem?.id);

  const [value, setValue] = useState(() =>
    sanitizeHtml(contentItem?.description || '', sanitizeConfig)
  );

  const handleSetValue = useCallback((dirty: string) => {
    setValue(sanitizeHtml(dirty || '', sanitizeConfig));
  }, []);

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

  const handleChange = useCallback(
    (e: ContentEditableEvent) => {
      isEditing.current = true;
      handleSetValue(e.target.value);
    },
    [handleSetValue]
  );

  useEffect(() => {
    if (!isEditing.current && value !== contentItem?.description) {
      handleSetValue(contentItem?.description || '');
    }
  }, [contentItem?.description, handleSetValue]);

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
