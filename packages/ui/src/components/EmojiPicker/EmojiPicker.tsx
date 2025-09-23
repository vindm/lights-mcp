'use client';

import { EmojiPicker as BaseEmojiPicker } from 'frimousse';
import { useState } from 'react';
import { Dropdown } from '../Dropdown';
import { TextInput } from '../TextInput';

export const EmojiPicker: React.FC<{
  onSelect: (emoji: string) => void;
  selected: string;
  className?: string;
  containerClassName?: string;
  buttonClassName?: string;
}> = ({ onSelect, selected, containerClassName, buttonClassName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(selected);

  return (
    <Dropdown
      label={selectedEmoji}
      buttonProps={{
        size: 'xs',
        color: 'default'
      }}
      containerClassName={containerClassName}
      buttonClassName={buttonClassName}
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <BaseEmojiPicker.Root
        onEmojiSelect={(emoji) => {
          setSelectedEmoji(emoji.emoji);
          setIsOpen(false);
          onSelect(emoji.emoji);
        }}
        className='isolate flex h-[368px] w-fit flex-col bg-white dark:bg-neutral-900'
      >
        <TextInput
          size='xs'
          placeholder='Search emoji...'
          className={'mx-2 mt-2'}
          Component={BaseEmojiPicker.Search}
        />

        <BaseEmojiPicker.Viewport className='relative flex-1 outline-hidden'>
          <BaseEmojiPicker.Loading className='absolute inset-0 flex items-center justify-center text-neutral-400 text-sm dark:text-neutral-500'>
            Loading…
          </BaseEmojiPicker.Loading>
          <BaseEmojiPicker.Empty className='absolute inset-0 flex items-center justify-center text-neutral-400 text-sm dark:text-neutral-500'>
            No emoji found.
          </BaseEmojiPicker.Empty>
          <BaseEmojiPicker.List
            className='select-none pb-1.5'
            components={{
              CategoryHeader: ({ category, ...props }) => (
                <div
                  className='bg-white px-3 pt-3 pb-1.5 font-medium text-neutral-600 text-xs dark:bg-neutral-900 dark:text-neutral-400'
                  {...props}
                >
                  {category.label}
                </div>
              ),
              Row: ({ children, ...props }) => (
                <div className='scroll-my-1.5 px-1.5' {...props}>
                  {children}
                </div>
              ),
              Emoji: ({ emoji, ...props }) => (
                <button
                  className='flex size-8 items-center justify-center rounded-md text-lg data-[active]:bg-neutral-100 dark:data-[active]:bg-neutral-800'
                  {...props}
                >
                  {emoji.emoji}
                </button>
              )
            }}
          />
        </BaseEmojiPicker.Viewport>
      </BaseEmojiPicker.Root>
    </Dropdown>
  );
};
