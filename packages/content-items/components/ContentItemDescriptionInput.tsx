'use client';

import debounce from 'lodash/debounce';
import React, { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import ContentEditable, { ContentEditableEvent } from 'react-contenteditable';
import { useAnalytics } from '#/packages/analytics';
import { useUpdateContentItemDescriptionMutation } from '#/packages/content-items/queries/useContentItemMutation';
import { ContentItem } from '../types';

export const ContentItemDescriptionInput: React.FC<{ contentItem?: ContentItem }> = ({
  contentItem
}) => {
  const analytics = useAnalytics();
  const updateDescription = useUpdateContentItemDescriptionMutation(contentItem?.id);

  const [value, setValue] = useState(contentItem?.description || '');
  const [_, startTransition] = useTransition();

  const debouncedUpdateDescription = useRef(
    debounce((newValue) => {
      analytics.track('contentItem.updateDescription', contentItem);
      startTransition(() => {
        updateDescription.mutate(newValue);
      });
    }, 500)
  ).current;

  const handleChange = useCallback((e: ContentEditableEvent) => {
    setValue(e.target.value);
  }, []);

  useEffect(() => {
    if (value === contentItem?.description) {
      return;
    }

    debouncedUpdateDescription(value);

    return () => {
      debouncedUpdateDescription.cancel();
    };
  }, [contentItem?.description, value, debouncedUpdateDescription]);

  return (
    <ContentEditable
      html={value}
      placeholder={'Add description...'}
      onChange={handleChange}
      className='outline-none font-sans text-sm text-gray-600 cursor-text leading-6 [&>span]:!font-sans [&>span]:!text-sm [&>span]:!text-gray-500 '
    />
  );
};
