import { XMarkIcon } from '@heroicons/react/24/outline';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { Button, Collapsible, classNames } from '#/packages/ui';
import { UiSize } from '#/packages/ui/src/types';

const TOPICS = [
  {
    title: 'Analyze performance',
    topics: [
      'What changed in my performance last month?',
      'Which campaigns improved or declined the most?',
      'What drove the biggest increases or drops in conversions?',
      'Which metrics had unusual spikes or anomalies?',
      'Which channels or placements performed best overall?'
    ]
  },
  {
    title: 'Discover opportunities',
    topics: [
      'Where is budget being wasted right now?',
      'Which campaigns should we scale immediately?',
      'Where are we missing potential profitable segments?',
      'Which experiments should we run next month?'
    ]
  },
  {
    title: 'Find patterns',
    topics: [
      'Which creative themes are driving the best results?',
      'What patterns differentiate high vs low-performing ads?',
      'Are any ad formats showing fatigue or declining efficiency?',
      'Which hooks, messages, or visual styles work best?',
      'What should we stop producing based on recent data?'
    ]
  },
  {
    title: 'Optimize creatives',
    topics: [
      'Can you help me come up with new ad ideas?',
      'Which new angles should we test next?',
      'What creative concepts are missing in my account?',
      'What hooks could improve engagement and CTR?',
      'What high-impact experiments should we launch this week?'
    ]
  }
];

export const RelatedTopic = (props: {
  size?: UiSize;
  hint: string;
  icon?: any;
  onSelect: (hint: string) => void;
  className?: string;
  buttonClassName?: string;
}) => {
  const { hint, icon, size = 'lg', onSelect, buttonClassName } = props;

  return (
    <Button
      size={size}
      color={'white'}
      weight={'ghost'}
      className={classNames(
        'text-xs rounded-none whitespace-normal break-words items-start w-full text-left font-medium text-dark-800',
        'ease-out',
        'px-4 py-2.5 pr-5 gap-2',
        buttonClassName
      )}
      onClick={() => onSelect(hint)}
      icon={icon}
      iconProps={{ className: 'text-dark-700 my-0.5' }}
      data-testid={`ai-suggestion`}
    >
      <span className={'text-start leading-5'}>{hint}</span>
    </Button>
  );
};

export const RelatedTopicsGroups = (props: { selectSuggestion: (hint: string) => void }) => {
  const { selectSuggestion } = props;
  const [expanded, setExpanded] = React.useState(null);
  const [appeared, setAppeared] = React.useState(false);

  return (
    <div className={classNames('flex items-start w-full justify-center flex-wrap')}>
      <AnimatePresence>
        {TOPICS.map((datum, i) => {
          return expanded === null || expanded === i ? (
            <motion.div
              key={datum.title}
              className={'flex overflow-hidden grow-0'}
              initial={{
                opacity: 0,
                width: 0,
                margin: 0,
                translateX: '-40px'
              }}
              animate={{
                opacity: 1,
                translateX: 0,
                width: expanded === i ? '100%' : 'auto',
                margin: expanded === i ? 0 : '8px',
                transition: appeared
                  ? expanded === i
                    ? undefined
                    : { duration: 0 }
                  : {
                      duration: 0.35,
                      delay: 2 + 0.35 * i,
                      ease: 'easeInOut'
                    }
              }}
              exit={{
                opacity: 0,
                width: 0,
                margin: 0,
                transition: { duration: 0 }
              }}
              onAnimationComplete={!appeared ? () => setAppeared(true) : undefined}
            >
              <RelatedTopics
                expanded={expanded === i}
                setExpanded={() => setExpanded(i)}
                title={
                  <div className={'flex relative justify-between items-center px-4 pr-3.5'}>
                    <h3
                      className={
                        'text-xs text-dark-700 font-medium whitespace-nowrap  overflow-hidden overflow-ellipsis max-w-full select-none'
                      }
                    >
                      {datum.title}
                    </h3>
                    {expanded === i ? (
                      <Button
                        weight={'ghost'}
                        color={'white'}
                        clickArea
                        icon={XMarkIcon}
                        onClick={() => setExpanded(null)}
                      />
                    ) : null}
                  </div>
                }
                selectSuggestion={selectSuggestion}
                relatedTopics={datum.topics.map((prompt) => ({ prompt }))}
              />
            </motion.div>
          ) : null;
        })}
      </AnimatePresence>
    </div>
  );
};

export const RelatedTopics = (props: {
  relatedTopics: { prompt: string }[];
  selectSuggestion: (hint: string) => void;
  className?: string;
  delay?: number;
  initial?: boolean;
  expanded?: boolean;
  title?: string | React.ReactNode;
  setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}) => (
  <div
    className={classNames(
      'flex flex-col bg-neutral-50 rounded-2xl overflow-hidden ',
      'transition-all',
      props.expanded ? 'w-full pt-4' : 'py-2 cursor-pointer hover:bg-neutral-100',
      props.className
    )}
    onClick={!props.expanded ? () => props.setExpanded(true) : undefined}
  >
    {typeof props.title === 'string' ? <h3 className={''}>{props.title}</h3> : props.title}
    <Collapsible expanded={props.expanded} exitDuration={0}>
      <ul
        className={
          'flex flex-col flex-wrap justify-center items-center divide-y divide-neutral-100 mt-1 mb-2 overflow-hidden'
        }
      >
        {props?.relatedTopics?.map((hint, i: number) => (
          <li key={i} className={'w-full overflow-hidden'}>
            <RelatedTopic
              hint={hint.prompt}
              onSelect={props.selectSuggestion}
              className={'w-full overflow-hidden'}
            />
          </li>
        ))}
      </ul>
    </Collapsible>
  </div>
);
