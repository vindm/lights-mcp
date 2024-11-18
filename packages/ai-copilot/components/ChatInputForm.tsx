import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Button, TextArea, classNames } from '#/packages/ui';

export const ChatInputForm = (props) => {
  const { message, setMessage, isMessageComplete, onSendMessage, className, disabled } = props;

  const handleSendMessage = () => {
    if (isMessageComplete) {
      onSendMessage();
    }
  };

  return (
    <form
      className={classNames(className, 'p-4 ')}
      onSubmit={(e) => {
        e.preventDefault();
        handleSendMessage();
      }}
    >
      <div
        className={
          'flex flex-row items-end gap-2 pl-1 py-1 px-2 rounded-[36px] bg-white border border-primary-2/50 hover:border-primary-2 focus-within:!border-primary-3'
        }
      >
        <TextArea
          value={message}
          autoFocus={true}
          onChange={(e) => setMessage(e.target.value)}
          placeholder='Type your message here...'
          className='text-sm !border-0 rounded-3xl w-full !ring-0 !outline-0 resize-none max-h-96'
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
        />
        <div className='flex flex-col'>
          <Button
            type={'submit'}
            className='p-2.5 rounded-full text-primary-6 hover:bg-primary-2'
            tipProps={{
              content: ''
            }}
            color='primary'
            weight='ghost'
            noBorder
            isLoading={!isMessageComplete}
            isStatic={!isMessageComplete}
            isDisabled={isMessageComplete && (!message?.length || disabled)}
            icon={PaperAirplaneIcon}
          />
        </div>
      </div>
    </form>
  );
};
