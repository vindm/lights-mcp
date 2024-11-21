import { SparklesIcon } from '@heroicons/react/24/solid';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { ChatSuggestions, ISuggestion } from '#/packages/ai-copilot/components/ChatSuggestions';
import circlesSvg from '#/src/assets/illustrations/circles.svg';

export const ChatEmpty = (props: {
  onSuggestionSelect: (command: string) => void;
  suggestions: ISuggestion[];
}) => {
  const { onSuggestionSelect, suggestions } = props;

  return (
    <>
      <div className='flex flex-1 flex-col items-center justify-center '>
        <div
          className={`absolute inset-0 max-sm:hidden bg-primary-800/[2%]`}
          style={{
            WebkitMaskImage: `url(${circlesSvg.src})`,
            maskImage: `url(${circlesSvg.src})`,
            WebkitMaskSize: '250%',
            maskSize: '400',
            WebkitMaskPosition: 'start',
            maskPosition: 'start',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat'
          }}
        />
        <motion.div
          className={
            'flex flex-col items-center justify-center gap-4 max-w-48 pointer-events-none relative z-10'
          }
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <SparklesIcon className={'w-12 h-12 text-dark-400'} />
          <h2 className={'text-center text-[16px] font-normal text-dark-800'}>
            Chat with your data and ask for more insights
          </h2>
        </motion.div>
      </div>
      <ChatSuggestions
        onSelect={onSuggestionSelect}
        suggestions={suggestions}
        title={'Try one of these hints to get started'}
      />
    </>
  );
};
