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
          'flex flex-row items-end gap-2 pl-1 py-1 px-2 rounded-[36px] bg-white border border-dark-300 hover:border-primary-500 focus-within:!border-primary-700 transition-all'
        }
      >
        <TextArea
          value={message}
          autoFocus={true}
          data-test-id={'ask-ai-input'}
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
            data-test-id={'ask-ai-send-button'}
            type={'submit'}
            className='p-2.5 rounded-full hover:bg-primary-800 hover:text-white'
            tipProps={{
              content: ''
            }}
            color='primary'
            weight={!message?.length || disabled ? 'ghost' : 'solid'}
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
