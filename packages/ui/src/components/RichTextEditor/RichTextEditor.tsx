'use client';

import { BoldIcon, ItalicIcon, ListBulletIcon, NumberedListIcon } from '@heroicons/react/20/solid';
import debounce from 'lodash/debounce';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import ContentEditable, { ContentEditableEvent } from 'react-contenteditable';
import { createPortal } from 'react-dom';
import sanitizeHtml from 'sanitize-html';
import { classNames } from '#/packages/ui/src/utils/classNames';

import './editor.css';

const sanitizeConfig = {
  allowedTags: ['b', 'i', 'em', 'strong', 'a', 'p', 'h1', 'ul', 'ol', 'li', 'br', 'div'],
  allowedAttributes: {
    a: ['href']
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  transformTags: {
    div: 'p' // Convert divs to paragraphs for consistency
  }
};

interface SelectionInfo {
  text: string;
  top: number;
  left: number;
  width: number;
}

interface FormatButtonProps {
  cmd: string;
  arg?: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive?: () => boolean;
}

const FormatButton: React.FC<FormatButtonProps> = ({ cmd, arg, name, icon: Icon, isActive }) => {
  const handleMouseDown = (evt: React.MouseEvent) => {
    evt.preventDefault(); // Avoids losing focus from the editable area
    document.execCommand(cmd, false, arg); // Send the command to the browser
  };

  const active = isActive ? isActive() : false;

  return (
    <button
      className={`p-2 text-sm hover:bg-gray-100/80 rounded transition-colors ${
        active ? 'bg-gray-100 hover:bg-gray-100/80 text-primary-500' : 'text-gray-700'
      }`}
      type='button'
      title={name}
      onMouseDown={handleMouseDown}
    >
      <Icon className='h-4 w-4' />
    </button>
  );
};

const SimpleBubbleMenu: React.FC<{ selection: SelectionInfo }> = ({ selection }) => {
  const formatButtons: FormatButtonProps[] = [
    {
      cmd: 'bold',
      name: 'Bold',
      icon: BoldIcon,
      isActive: () => document.queryCommandState('bold')
    },
    {
      cmd: 'italic',
      name: 'Italic',
      icon: ItalicIcon,
      isActive: () => document.queryCommandState('italic')
    },
    {
      cmd: 'insertUnorderedList',
      name: 'Bullet List',
      icon: ListBulletIcon,
      isActive: () => document.queryCommandState('insertUnorderedList')
    },
    {
      cmd: 'insertOrderedList',
      name: 'Numbered List',
      icon: NumberedListIcon,
      isActive: () => document.queryCommandState('insertOrderedList')
    }
  ];

  return (
    <div
      className='absolute z-[99999999] flex w-fit max-w-[90vw] rounded bg-white [box-shadow:_0px_4px_8px_0px_rgba(10,_33,_31,_0.08)] p-1 gap-1 transform -translate-x-1/2'
      style={{
        top: selection.top,
        left: selection.left
      }}
    >
      {formatButtons.map((button, index) => (
        <FormatButton
          key={index}
          cmd={button.cmd}
          arg={button.arg}
          name={button.name}
          icon={button.icon}
          isActive={button.isActive}
        />
      ))}
    </div>
  );
};

export const RichTextEditor: React.FC<{
  content: string;
  setContent: (content: string) => void;
  placeholder?: string;
  editorClassName?: string;
  disabled?: boolean;
  debounceMs?: number;
}> = ({
  content,
  setContent,
  placeholder = 'Write some context...',
  editorClassName,
  disabled,
  debounceMs = 500
}) => {
  const [value, setValue] = useState(() => sanitizeHtml(content || '', sanitizeConfig));
  const [selection, setSelection] = useState<SelectionInfo | null>(null);
  const contentEditableRef = useRef<HTMLElement>(null);
  const isUserEditing = useRef(false);

  const debouncedSetContent = useRef(
    debounce((content: string) => {
      setContent(content);
      isUserEditing.current = false; // Reset editing flag after save
    }, debounceMs)
  ).current;

  const handleSetValue = useCallback(
    (dirty: string) => {
      const sanitized = sanitizeHtml(dirty || '', sanitizeConfig);
      setValue(sanitized);
      isUserEditing.current = true; // Set editing flag

      if (debounceMs > 0) {
        debouncedSetContent(sanitized);
      } else {
        setContent(sanitized);
        isUserEditing.current = false;
      }
    },
    [setContent, debouncedSetContent, debounceMs]
  );

  const handleChange = useCallback(
    (e: ContentEditableEvent) => {
      handleSetValue(e.target.value);
    },
    [handleSetValue]
  );

  const getSelectionPosition = useCallback((): SelectionInfo | null => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.toString().trim() === '') {
      return null;
    }

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    return {
      text: selection.toString().trim(),
      top: rect.top - 50, // Position bubble 50px above selection (viewport coordinates)
      left: rect.left + rect.width / 2, // Center horizontally (viewport coordinates)
      width: rect.width
    };
  }, []);

  const handleBlur = useCallback(
    (e: React.FocusEvent) => {
      // Only process content changes when focus moves to another element on the same page
      // Skip all processing for window switches (when relatedTarget is null)
      if (e.relatedTarget && !contentEditableRef.current?.contains(e.relatedTarget as Node)) {
        const sanitized = sanitizeHtml(value, sanitizeConfig);
        setValue(sanitized);

        // Ensure final value is saved immediately on blur
        if (debounceMs > 0) {
          debouncedSetContent.cancel();
          setContent(sanitized);
        }
        isUserEditing.current = false; // Clear editing flag on blur
      }

      // Hide selection bubble when losing focus (always)
      setTimeout(() => {
        setSelection(null);
      }, 100);
    },
    [value, setContent, debouncedSetContent, debounceMs]
  );

  const handleSelect = useCallback(() => {
    const selectionInfo = getSelectionPosition();
    setSelection(selectionInfo);
  }, [getSelectionPosition]);

  // Hide selection bubble when clicking elsewhere
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      if (!contentEditableRef.current?.contains(e.target as Node)) {
        setSelection(null);
      }
    };

    document.addEventListener('mousedown', handleDocumentClick);
    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
    };
  }, []);

  // Update internal value when content prop changes, but only if user is not actively editing
  useEffect(() => {
    if (!isUserEditing.current && content !== value) {
      setValue(sanitizeHtml(content || '', sanitizeConfig));
    }
  }, [content, value]);

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      debouncedSetContent.cancel();
    };
  }, [debouncedSetContent]);

  // Check if content is actually empty (ignoring HTML markup)
  const hasContent = value.replace(/<[^>]*>/g, '').trim().length > 0;

  return (
    <div className='w-full h-full relative'>
      <ContentEditable
        innerRef={contentEditableRef as any}
        disabled={disabled}
        html={value}
        onSelect={handleSelect}
        placeholder={hasContent ? '' : placeholder}
        onChange={handleChange}
        onBlur={handleBlur}
        className={classNames(
          'max-w-full min-h-full h-full p-2.5 outline-none font-sans text-sm text-gray-600 cursor-text leading-6',
          '[&_ul]:list-disc [&_ul]:list-inside [&_ul]:my-2 [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:my-2 [&_li]:mb-1',
          editorClassName
        )}
      />

      {/* Selection Bubble */}
      {selection && createPortal(<SimpleBubbleMenu selection={selection} />, document.body)}
    </div>
  );
};
