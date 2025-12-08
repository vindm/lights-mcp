'use client';

import { XMarkIcon } from '@heroicons/react/20/solid';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Popover } from 'react-aria-components';
import { IMenuItem, Menu, MenuKey, classNames } from '#/packages/ui';

export type InviteEmailsInputProps = {
  value: string[];
  invalidEmail?: string;
  onEmailRemove: (email: string) => void;
  onEmailAdd: (email: string) => void;
  onEmailsPaste: (emails: string[]) => string[];
  onErrorClear: () => void;
  autocompleteEmailOptions?: string[];
  onSearch?: (searchTerm: string) => void;
};

const MIN_SEARCH_TERM_LENGTH = 3;
const PLACEHOLDER_TEXT = 'e.g. john.doe@acme.com, virgnia.wolf@nobel.com';
const EMAIL_DELIMITERS_FOR_TYPING = [', ', ' '];
const EMAIL_DELIMITERS_FOR_PASTE = [',', '\n', '\\s'];

export const InviteEmailsInput = ({
  value: emails,
  onEmailRemove,
  onEmailAdd,
  onEmailsPaste,
  onErrorClear,
  autocompleteEmailOptions = [],
  onSearch
}: InviteEmailsInputProps) => {
  const [inputEmail, setInputEmail] = useState('');
  const [isAutocompleteMenuOpen, setIsAutocompleteMenuOpen] = useState(false);
  const [autocompleteSelectedEmail, setAutocompleteSelectedEmail] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputFieldRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const autocompleteMenuItems = useMemo<IMenuItem[]>(() => {
    return autocompleteEmailOptions.map((email) => ({
      id: email,
      label: email
    }));
  }, [autocompleteEmailOptions]);

  const setInputEmailWithSize = useCallback(
    (value: string) => {
      setInputEmail(value);

      requestAnimationFrame(() => {
        if (!inputRef.current) {
          return;
        }

        const input = inputRef.current;
        if (value.length > 0) {
          input.size = value.length + 1;
        } else if (emails.length === 0) {
          input.size = PLACEHOLDER_TEXT.length + 1;
        } else {
          // minimum size to prevent unexpected behavior in some browsers
          input.size = 1;
        }
      });
    },
    [emails.length]
  );

  const focusInput = useCallback(() => {
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, []);

  const parsePastedEmails = useCallback((text: string): string[] => {
    return text
      .split(new RegExp(`[${EMAIL_DELIMITERS_FOR_PASTE.join('')}]+`))
      .map((email) => email.trim())
      .filter((email) => email.length > 0);
  }, []);

  useEffect(() => {
    setIsAutocompleteMenuOpen(
      !!onSearch &&
        autocompleteEmailOptions.length > 0 &&
        inputEmail.length >= MIN_SEARCH_TERM_LENGTH
    );

    if (inputEmail.length >= MIN_SEARCH_TERM_LENGTH) {
      onSearch?.(inputEmail);
    }
  }, [onSearch, inputEmail, autocompleteEmailOptions.length]);

  const prevInputValueRef = useRef<string>('');
  useEffect(() => {
    const hasInputBecomeEmpty = prevInputValueRef.current !== '' && inputEmail === '';
    if (hasInputBecomeEmpty) {
      onErrorClear();
    }
    prevInputValueRef.current = inputEmail;
  }, [inputEmail, onErrorClear]);

  useEffect(() => {
    // clear the input email after it's been added to the list
    const trimmedInputEmail = inputEmail.replaceAll(',', '').trim();
    const wasEmailJustAdded =
      emails.includes(trimmedInputEmail) ||
      (autocompleteSelectedEmail && emails.includes(autocompleteSelectedEmail));

    if (wasEmailJustAdded) {
      setInputEmailWithSize('');
      setAutocompleteSelectedEmail(null);
    }
  }, [inputEmail, emails, focusInput, autocompleteSelectedEmail, setInputEmailWithSize]);

  useEffect(() => {
    // reset the input size to the placeholder text when the input becomes empty
    const isInputEmpty = inputEmail.length === 0 && emails.length === 0;
    if (isInputEmpty && inputRef.current) {
      inputRef.current.size = PLACEHOLDER_TEXT.length;
    }
  }, [inputEmail.length, emails.length]);

  const addEmail = useCallback(
    (email: string) => {
      const trimmedEmail = email.trim();
      if (!trimmedEmail) {
        return false;
      }

      const isDuplicate = emails.some(
        (existingEmail) => existingEmail.toLowerCase() === trimmedEmail.toLowerCase()
      );
      if (isDuplicate) {
        // silently ignore duplicates
        setInputEmailWithSize('');
        setIsAutocompleteMenuOpen(false);
        focusInput();
        return false;
      }

      onEmailAdd(trimmedEmail);
      setIsAutocompleteMenuOpen(false);

      // we don't clear the input immediately - let the useEffect check if it was added
      // if validation fails, the email will remain in the input for the user to correct
    },
    [emails, onEmailAdd, setInputEmailWithSize, focusInput]
  );

  const handlePaste = useCallback(
    (event: React.ClipboardEvent<HTMLInputElement>) => {
      event.preventDefault();
      const pastedText = event.clipboardData.getData('text');
      const parsedEmails = parsePastedEmails(pastedText);

      if (parsedEmails.length === 0) {
        return;
      }

      const uniquePastedEmails = Array.from(new Set(parsedEmails));
      const newEmails = uniquePastedEmails.filter(
        (email) =>
          !emails.some((existingEmail) => existingEmail.toLowerCase() === email.toLowerCase())
      );

      if (newEmails.length === 0) {
        setInputEmailWithSize('');
        setIsAutocompleteMenuOpen(false);
        return;
      }

      const invalidEmails = onEmailsPaste(newEmails);
      const trimmedInvalidEmails = invalidEmails.join(',').trim();
      setInputEmailWithSize(trimmedInvalidEmails.length > 0 ? trimmedInvalidEmails : '');

      setIsAutocompleteMenuOpen(false);
      focusInput();
    },
    [emails, onEmailsPaste, parsePastedEmails, focusInput, setInputEmailWithSize]
  );

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value;

      for (const delimiter of EMAIL_DELIMITERS_FOR_TYPING) {
        if (newValue.endsWith(delimiter)) {
          const emailBeforeDelimiter = newValue.slice(0, -delimiter.length).trim();
          if (emailBeforeDelimiter) {
            addEmail(emailBeforeDelimiter);
            return;
          }
        }
      }

      setInputEmailWithSize(newValue);
    },
    [addEmail, setInputEmailWithSize]
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      switch (event.key) {
        case 'Enter':
        case 'Tab': {
          event.preventDefault();
          if (inputEmail.trim().length > 0) {
            addEmail(inputEmail);
          }
          break;
        }

        case 'Escape': {
          setIsAutocompleteMenuOpen(false);
          break;
        }

        case 'ArrowDown': {
          if (isAutocompleteMenuOpen && autocompleteMenuItems.length > 0) {
            event.preventDefault();
            requestAnimationFrame(() => {
              // query for the first focusable menu item in the document
              // the Popover is rendered in a portal, so we search the entire document
              const firstMenuItem = document.querySelector<HTMLElement>(
                '[role="menu"] [role="menuitem"]:not([aria-disabled="true"])'
              );
              if (firstMenuItem) {
                firstMenuItem.focus();
              }
            });
          }
          break;
        }

        case 'Backspace': {
          if (!inputEmail && emails.length > 0) {
            event.preventDefault();
            const lastEmail = emails[emails.length - 1];
            if (lastEmail) {
              onEmailRemove(lastEmail);
            }
            focusInput();
          }
          break;
        }

        default:
          break;
      }
    },
    [
      inputEmail,
      emails,
      onEmailRemove,
      addEmail,
      focusInput,
      isAutocompleteMenuOpen,
      autocompleteMenuItems.length
    ]
  );

  const handleEmailChipRemove = useCallback(
    (emailToRemove: string) => {
      onEmailRemove(emailToRemove);
      focusInput();
    },
    [onEmailRemove, focusInput]
  );

  const handleAutocompleteSelect = useCallback(
    (key: MenuKey | MenuKey[]) => {
      const emailKey = Array.isArray(key) ? key[0] : key;
      if (typeof emailKey === 'string') {
        setAutocompleteSelectedEmail(emailKey);
        addEmail(emailKey);
      }
    },
    [addEmail]
  );

  const handleEmailContainerClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement;
      const isEmailChip = target.closest('[data-email-chip]');
      if (!isEmailChip && inputRef.current) {
        focusInput();
      }
    },
    [focusInput]
  );

  const handleBlur = useCallback(
    (event: React.FocusEvent<HTMLInputElement>) => {
      const relatedTarget = event.relatedTarget as HTMLElement | null;
      const isFocusMovingToMenu =
        relatedTarget &&
        (relatedTarget.closest('[role="menu"]') || relatedTarget.closest('[role="menuitem"]'));

      if (inputEmail.trim().length > 0 && !isFocusMovingToMenu) {
        addEmail(inputEmail);
      }
    },
    [inputEmail, addEmail]
  );

  return (
    <div className='flex flex-col gap-2'>
      <div className='relative' ref={containerRef}>
        <div
          ref={inputFieldRef}
          onClick={handleEmailContainerClick}
          className={classNames(
            'flex flex-wrap gap-1 items-center min-h-[2.5rem] px-3 py-2 border rounded-md cursor-text',
            'bg-white border-neutral-300 focus-within:ring-1 focus-within:ring-primary-500 focus-within:border-primary-500'
          )}
        >
          {/* Email chips */}
          {emails.map((email) => (
            <div
              key={email}
              role='group'
              aria-label={`Email: ${email}`}
              data-email-chip
              className='inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 rounded text-sm flex-shrink-0 whitespace-nowrap h-6'
            >
              <span className='text-gray-800'>{email}</span>
              <button
                type='button'
                onClick={() => handleEmailChipRemove(email)}
                className='text-gray-500 hover:text-gray-700 flex-shrink-0 ml-0.5'
                aria-label={`Remove ${email}`}
              >
                <XMarkIcon className='w-3.5 h-3.5' />
              </button>
            </div>
          ))}

          <input
            className='shadow-none border-none focus:ring-0 p-0 h-6 bg-transparent whitespace-nowrap'
            name='emails'
            type='text'
            ref={inputRef}
            value={inputEmail}
            placeholder={emails.length === 0 ? PLACEHOLDER_TEXT : ''}
            size={PLACEHOLDER_TEXT.length}
            autoComplete='off'
            spellCheck={false}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            onBlur={handleBlur}
            // ignores password managers
            data-lpignore='true'
            data-1p-ignore='true'
            data-bwignore='true'
            data-dashlane-ignore='true'
            data-form-type='other'
          />
        </div>
        <Popover
          isOpen={isAutocompleteMenuOpen}
          // this is necessary to prevent the popover from stealing the focus from the input
          isNonModal={true}
          className='bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto max-w-[calc(100vw-2rem)]'
          onOpenChange={(isOpen) => setIsAutocompleteMenuOpen(isOpen)}
          triggerRef={inputFieldRef}
          placement='bottom start'
          offset={4}
          crossOffset={0}
          style={{
            width: inputFieldRef.current?.clientWidth
          }}
        >
          <Menu
            items={autocompleteMenuItems}
            onAction={handleAutocompleteSelect}
            size='sm'
            className='border-0 shadow-none'
            emptyList='No matches found'
          />
        </Popover>
      </div>
    </div>
  );
};
