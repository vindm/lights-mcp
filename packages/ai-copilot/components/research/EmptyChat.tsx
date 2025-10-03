import { motion } from 'framer-motion';
import React from 'react';
import { RelatedTopics } from '#/packages/ai-copilot/components/research/RelatedTopics';
import { AISparkIcon } from '#/packages/ui/src/icons/AISparkIcon';

export const EmptyChat = (props) => {
  const { selectSuggestion } = props;

  return (
    <div className='flex flex-1 flex-col items-center justify-evenly'>
      <motion.div
        className={
          'flex flex-col items-center justify-center gap-4 max-w-48 pointer-events-none relative z-10'
        }
        initial={{ translateY: '-10%', opacity: 0 }}
        animate={{
          translateY: '0',
          opacity: 1,
          transition: {
            ease: 'easeIn',
            delay: 0,
            duration: 0.35
          }
        }}
        exit={{ translateY: '-10%', opacity: 0 }}
      >
        <AISparkIcon className={'w-12 h-12 text-dark-400'} />
        <h2 className={'text-center text-[16px] font-normal text-dark-800'}>
          Chat with your data and ask for more insights
        </h2>
      </motion.div>

      <motion.div
        className={'flex flex-col gap-4 w-full'}
        initial={{ translateY: '-10%', opacity: 0 }}
        animate={{
          translateY: '0',
          opacity: 1,
          transition: {
            ease: 'easeIn',
            delay: 0.7,
            duration: 0.35
          }
        }}
        exit={{ translateY: '-10%', opacity: 0 }}
      >
        <h3 className={'text-center text-dark-800 text-sm font-normal'}>
          Try one of these research topics to get started
        </h3>

        <div className={'px-4 sm:px-10 w-full space-y-2'}>
          <RelatedTopics
            delay={1}
            className={'font-medium'}
            selectSuggestion={selectSuggestion}
            relatedTopics={[
              {
                prompt: 'What’s driving performance last 14 days?'
              },
              {
                prompt: 'Which campaigns are wasting budget?'
              },
              {
                prompt: 'Are we improving or declining vs last period?'
              },
              {
                prompt: 'What creative trends can we learn from?'
              },
              {
                prompt: 'Can you help me come up with new ad ideas?'
              },
              {
                prompt: 'Which promotions or offers perform best?'
              }
            ]}
          />
        </div>
      </motion.div>
    </div>
  );
};
