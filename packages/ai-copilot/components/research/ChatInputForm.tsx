import { ArrowUpIcon } from '@heroicons/react/20/solid';
import React, { useContext } from 'react';
import { AdAccountSelect } from '#/packages/ai-copilot/components/research/AdAccountSelect';
import { EffortSelector } from '#/packages/ai-copilot/components/research/EffortSelector';
import { Button, TextArea, classNames } from '#/packages/ui';
import { UserPreferencesContext } from '#/src/libs/session/user/UserPreferencesProvider';

export const ChatInputForm = (props) => {
  const { message, setMessage, isMessageComplete, onSendMessage, className, disabled } = props;

  const { adsAccountIds, setAccountIds, researchEffort, setResearchEffort } =
    useContext(UserPreferencesContext);

  const handleSendMessage = () => {
    if (isMessageComplete) {
      onSendMessage();
    }
  };

  const isBtnDisabled = isMessageComplete && (!message?.length || disabled);

  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        handleSendMessage();
      }}
    >
      <div className='flex flex-col rounded-2xl shadow-xl bg-white border border-gray-200 hover:border-primary-500 focus-within:!border-primary-600 transition-all'>
        <TextArea
          value={message}
          autoFocus
          rows={2}
          data-test-id={'ask-ai-input'}
          onChange={(e) => setMessage(e.target.value)}
          placeholder='Ask anything...'
          className='pb-2 pt-4 px-4 text-sm !border-0 w-full !ring-0 !outline-0 resize-none bg-transparent'
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
        />

        <div className='flex flex-row items-center justify-between w-full mb-2'>
          <div className='flex flex-row items-center gap-4 ml-2 text-xs text-dark-800 justify-between w-full'>
            <AdAccountSelect
              buttonClassName={'rounded-2xl pl-2 border-gray-200'}
              weight={'solid'}
              color={'white'}
              value={adsAccountIds}
              onChange={setAccountIds}
            />
            <EffortSelector
              buttonClassName={'rounded-2xl pl-4 border-gray-200'}
              weight={'solid'}
              color={'white'}
              value={researchEffort}
              onChange={setResearchEffort}
            />
          </div>

          <Button
            data-test-id={'ask-ai-send-button'}
            type={'submit'}
            color='neutral'
            weight={!message?.length || 'solid'}
            noBorder
            isLoading={!isMessageComplete}
            isStatic={!isMessageComplete}
            isDisabled={isBtnDisabled}
            icon={ArrowUpIcon}
            iconProps={{ className: 'stroke-white' }}
            className={classNames(
              'p-1.5 mx-2 rounded-full',
              isBtnDisabled
                ? 'bg-neutral-200'
                : 'bg-primary-600 text-light-950 hover:bg-primary-800'
            )}
          />
        </div>
      </div>
    </form>
  );
};
