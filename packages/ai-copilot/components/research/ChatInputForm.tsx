import { ChevronDownIcon } from '@heroicons/react/16/solid';
import { ArrowUpIcon } from '@heroicons/react/20/solid';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext } from 'react';
import { AdAccountSelector } from '#/packages/ads-account/components/AdAccountSelector';
import { Button, TextArea, classNames } from '#/packages/ui';
import { UserPreferencesContext } from '#/src/libs/session/user/UserPreferencesProvider';

export const ChatInputForm = (props) => {
  const {
    message,
    setMessage,
    isNewChat,
    isMessageComplete,
    onSendMessage,
    className,
    disabled,
    scrollToEnd,
    rows = 2,
    animating
  } = props;

  const { adsAccountIds, setAccountIds } = useContext(UserPreferencesContext);

  const handleSendMessage = () => {
    if (isMessageComplete) {
      onSendMessage();
    }
  };

  const isBtnDisabled = isMessageComplete && (!message?.length || disabled);

  return (
    <form
      className={classNames('relative', className)}
      onSubmit={(e) => {
        e.preventDefault();
        handleSendMessage();
      }}
    >
      <AnimatePresence>
        {scrollToEnd ? (
          <motion.div
            initial={{ opacity: 0, y: '30px' }}
            animate={{ opacity: 1, y: 0, transition: { delay: 1 } }}
            exit={{ opacity: 0, y: '30px' }}
          >
            <Button
              icon={ChevronDownIcon}
              tip={{
                content: 'Scroll to bottom'
              }}
              size={'lg'}
              className='absolute -top-11 left-1/2 z-10 -translate-x-1/2 rounded-full bg-neutral-600/70 hover:bg-neutral-700 text-white p-2 shadow-xl'
              weight={'solid'}
              color={'neutral'}
              onClick={scrollToEnd}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className='relative z-10 flex flex-col rounded-lg shadow-lg bg-gray-50 border border-gray-200 hover:border-primary-500 focus-within:!border-primary-600 transition-all'>
        <TextArea
          value={message}
          autoFocus
          rows={rows}
          disableResize={animating}
          data-test-id={'ask-ai-input'}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={isNewChat ? 'Ask anything...' : 'Ask follow up questions'}
          className={classNames(
            'pb-2 pt-4 px-4 text-sm !border-0 w-full !ring-0 !outline-0 resize-none bg-transparent',
            'focus:h-50 placeholder:text-dark-700 placeholder:font-medium placeholder:text-md'
          )}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
        />

        <div className='flex flex-row items-center justify-between w-full mb-2'>
          <div className='flex flex-row items-center gap-4 ml-2 text-xs text-dark-800 justify-between w-full'>
            <AdAccountSelector
              prefix={null}
              buttonClassName={'rounded-lg pl-2 text-gray-500'}
              openButtonClassName={'text-gray-200'}
              weight={'ghost'}
              color={'white'}
              value={adsAccountIds}
              withChevron={false}
              onChange={setAccountIds}
            />
            {/*<EffortSelector*/}
            {/*  buttonClassName={'rounded-2xl pl-2 border-gray-200'}*/}
            {/*  weight={'solid'}*/}
            {/*  color={'white'}*/}
            {/*  value={researchEffort}*/}
            {/*  onChange={setResearchEffort}*/}
            {/*/>*/}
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
