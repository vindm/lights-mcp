'use client';
import { useCallback, useEffect, useState } from 'react';

export type useCopyToClipboardProps = {
  text?: string;
  html?: string;
  hoverTooltipText?: string;
  copiedTooltipText?: string;
  hovered?: boolean;
  success?: boolean;
  onCopy?: () => void;
};

export const copyToClipboard = async (text: string, html?: string) => {
  if (html && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
    try {
      const htmlBlob = new Blob([html], { type: 'text/html' });
      const textBlob = new Blob([text], { type: 'text/plain' });
      const item = new ClipboardItem({
        'text/html': htmlBlob,
        'text/plain': textBlob
      });
      await navigator.clipboard.write([item]);

      return;
    } catch (error) {
      console.error('Failed to copy rich text, falling back to plain text.', error);
    }
  }

  return navigator.clipboard.writeText(text);
};

export const useCopyToClipboard = (props: useCopyToClipboardProps) => {
  const {
    text,
    hoverTooltipText = 'Copy',
    copiedTooltipText = 'Copied!',
    hovered,
    success,
    onCopy
  } = props;

  const [isCopied, setIsCopied] = useState(success);

  const hideMessage = useCallback(() => {
    setIsCopied(false);
  }, []);

  const copy = useCallback(
    async (textToBeCopied?: string, htmlToBeCopied?: string) => {
      const textToCopy = textToBeCopied || text;

      if (textToCopy) {
        await copyToClipboard(textToCopy, htmlToBeCopied);
        setIsCopied(true);
        onCopy?.();
      }
    },
    [text, onCopy]
  );

  useEffect(() => {
    const timeout = isCopied && setTimeout(hideMessage, 2000);

    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [isCopied, hideMessage]);

  const hoverTip = {
    title: hoverTooltipText,
    open: hovered
  };

  const copiedTip = {
    title: copiedTooltipText,
    forceOpen: true,
    open: true
  };

  return {
    copy,
    isCopied,
    tip: isCopied ? copiedTip : hoverTip
  };
};
