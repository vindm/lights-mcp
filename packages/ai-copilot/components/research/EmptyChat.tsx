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
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <AISparkIcon className={'w-12 h-12 text-dark-400'} />
        <h2 className={'text-center text-[16px] font-normal text-dark-800'}>
          Chat with your data and ask for more insights
        </h2>
      </motion.div>

      <div className={'flex flex-col gap-4 w-full'}>
        <h3 className={'text-center text-dark-800 text-sm font-normal'}>
          Try one of these research topics to get started
        </h3>

        <div className={'px-4 sm:px-10 w-full space-y-2'}>
          <RelatedTopics
            selectSuggestion={selectSuggestion}
            relatedTopics={[
              {
                prompt: 'What’s driving performance this week?'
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

        {/*{[*/}
        {/*  RequestCategory.PERFORMANCE,*/}
        {/*  RequestCategory.DIAGNOSTIC,*/}
        {/*  RequestCategory.CREATIVE,*/}
        {/*  RequestCategory.LOOKUP*/}
        {/*].map((category) => {*/}
        {/*  const Icon = requestCategoryIcon[category];*/}
        {/*  return (*/}
        {/*    <div key={category} className={'px-4 sm:px-10 w-full space-y-2'}>*/}
        {/*      <div className={'flex items-center gap-2'}>*/}
        {/*        <Icon className={'w-4 h-4 text-primary-600'} />*/}
        {/*        <h3 className={'text-sm'}>{requestCategoryLabel[category]}</h3>*/}
        {/*      </div>*/}
        {/*      <RelatedTopics selectSuggestion={selectSuggestion} relatedTopics={TOPICS[category]} />*/}
        {/*    </div>*/}
        {/*  );*/}
        {/*})}*/}
      </div>
    </div>
  );
};
