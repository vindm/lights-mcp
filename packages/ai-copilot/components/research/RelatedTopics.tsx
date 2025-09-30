import { DocumentMagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { Button, classNames } from '#/packages/ui';
import { UiSize } from '#/packages/ui/src/types';

export const RelatedTopic = (props: {
  size?: UiSize;
  hint: string;
  icon?: any;
  onSelect: (hint: string) => void;
  className?: string;
  buttonClassName?: string;
}) => {
  const {
    hint,
    icon = DocumentMagnifyingGlassIcon,
    size = 'lg',
    onSelect,
    buttonClassName
  } = props;

  return (
    <Button
      size={size}
      color={'white'}
      weight={'outline'}
      className={classNames(
        'text-xs rounded whitespace-normal break-words items-start w-full',
        'bg-neutral-50 border-neutral-50 ease-out',
        'px-2 py-2 pr-5 gap-2',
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

export const RelatedTopics = (props: {
  relatedTopics: { type: string; prompt: string }[];
  delay?: number;
  initial?: boolean;
}) => (
  <ul
    className={classNames(
      'flex flex-col flex-wrap justify-center items-center gap-2',
      props.className
    )}
  >
    <AnimatePresence initial={props.initial}>
      {props?.relatedTopics?.map((hint, i: number) => (
        <motion.li
          key={i}
          className={'w-full'}
          initial={{ translateY: '10%', opacity: 0 }}
          animate={{
            translateY: '0%',
            opacity: 1,
            transition: {
              ease: 'easeIn',
              delay: (props.delay ?? 0) + i * 0.2,
              duration: 0.35
            }
          }}
        >
          <RelatedTopic
            key={i}
            hint={hint.prompt}
            onSelect={props.selectSuggestion}
            className={'w-full'}
          />
        </motion.li>
      ))}
    </AnimatePresence>
  </ul>
);
