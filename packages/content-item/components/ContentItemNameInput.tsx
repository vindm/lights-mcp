'use client';

import { debounce } from 'lodash';
import React, { ChangeEvent, useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useUpdateContentItemNameMutation } from '#/packages/content-item/queries/useContentItemMutation';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { contentItemName, isFolderContentItem } from '../utils';

export const ContentItemNameInput: React.FC<{
  contentItem?: ContentItem;
  disabled?: boolean;
}> = ({ contentItem, disabled }) => {
  const analytics = useAnalytics();
  const updateReportInfo = useUpdateContentItemNameMutation(contentItem?.id);

  const inputRef = useRef<HTMLInputElement>(null);

  const [value, setValue] = useState(contentItem?.name);
  const isEditing = useRef(false);

  const debouncedUpdateName = useRef(
    debounce((newValue) => {
      analytics.track('contentItem.updateName', contentItem);

      updateReportInfo.mutate(
        { name: newValue },
        {
          onSettled: () => {
            isEditing.current = false;
          }
        }
      );
    }, 500)
  ).current;

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    isEditing.current = true;
    setValue(e.target.value);
  }, []);

  useEffect(() => {
    if (!isEditing.current && value !== contentItem?.name) {
      setValue(contentItem?.name || '');
    }
  }, [contentItem?.name]);

  useEffect(() => {
    if (isEditing.current) {
      debouncedUpdateName(value);
    }

    return () => {
      debouncedUpdateName.cancel();
    };
  }, [contentItem?.name, value, debouncedUpdateName]);

  useEffect(() => {
    if (
      contentItem?.id &&
      document.activeElement !== inputRef.current &&
      contentItem?.name === ''
    ) {
      inputRef.current?.focus();
    }
  }, [contentItem?.id]);

  useEffect(() => {
    if (contentItem?.name && inputRef.current && document.activeElement !== inputRef.current) {
      inputRef.current.value = contentItem.name;
    }
  }, [contentItem?.name]);

  useEffect(() => {
    document.title = [contentItemName(contentItem), 'Superads'].filter(Boolean).join(' | ');
  }, [contentItem?.name]);

  return (
    <input
      className={
        'flex-1 w-full bg-transparent text-2xl md:text-3xl p-0 font-medium leading-none tracking-tight text-gray-900 truncate !outline-none focus:ring-0 shadow-none border-0 !outline-[0]'
      }
      disabled={disabled}
      style={{ outline: 'none', boxShadow: 'none' }}
      value={value}
      ref={inputRef}
      placeholder={contentItem?.name == '' ? contentItemName(contentItem) : undefined}
      onChange={handleChange}
    />
  );
};
