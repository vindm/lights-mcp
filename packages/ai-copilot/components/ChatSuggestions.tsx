import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';
import { mdComponents } from '#/packages/ai-copilot/components/MessageMarkdown';
import { useCopilotType } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { useAnalytics } from '#/packages/analytics';
import { Button, Skeleton, classNames } from '#/packages/ui';
import { UiSize } from '#/packages/ui/src/types';

export type ISuggestion = {
  name: string;
  icon: any;
  command?: string;
};

interface SuggestionsProps {
  size: UiSize;
  title?: React.ReactNode;
  onSelect: (command: string) => void;
  suggestions: ISuggestion[];
  isLoading?: boolean;
}

export const ChatSuggestions: React.FC<SuggestionsProps> = ({
  size = 'md',
  title,
  onSelect,
  suggestions
}) => {
  const analytics = useAnalytics();
  const { isAdCopilot } = useCopilotType();

  return (
    <motion.div
      className={classNames('flex flex-col gap-4', {
        'gap-4': size === 'md',
        'gap-2': size === 'sm'
      })}
      initial={{ translateY: '10%', opacity: 0 }}
      animate={{ translateY: 0, opacity: 1, transition: { delay: 0.5, duration: 0.15 } }}
      exit={{ translateY: '20%', opacity: 0, transition: { delay: 0, duration: 1 } }}
    >
      {typeof title === 'string' ? (
        <h3 className={'text-center text-dark-800 text-sm font-normal'}>{title}</h3>
      ) : (
        title
      )}
      <div
        className={classNames('flex flex-col items-center gap-2', {
          'gap-2': size === 'md',
          'gap-1': size === 'sm'
        })}
      >
        <AnimatePresence>
          {suggestions.map((suggestion, index) => (
            <Suggestion
              size={size}
              key={suggestion.command || suggestion.name}
              hint={suggestion.command || suggestion.name}
              icon={suggestion.icon}
              className={'max-w-[90%]'}
              buttonClassName={isAdCopilot ? 'min-w-[285px]' : 'min-w-[330px]'}
              onSelect={(value) => {
                onSelect(value);
                analytics.track('ai-copilot.chat.initial-hint.selected', {
                  name: suggestion.name
                });
              }}
              initial={{ translateY: '10%', opacity: 0 }}
              exit={{ translateY: '-10%', opacity: 0 }}
              animate={{
                translateY: '0%',
                opacity: 1,
                transition: {
                  ease: 'easeIn',
                  delay: 0.65 + index * 0.2,
                  duration: 0.35
                }
              }}
            />
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export const Suggestion = (props: {
  size?: UiSize;
  hint: string;
  icon?: any;
  onSelect: (hint: string) => void;
  className?: string;
  buttonClassName?: string;
}) => {
  const { hint, icon, size = 'md', onSelect, buttonClassName, ...rest } = props;

  return (
    <motion.div key={hint} {...rest}>
      <Button
        size={'lg'}
        color={'primary'}
        weight={'outline'}
        className={classNames(
          'text-sm font-normal rounded-3xl px-4 py-1.5 whitespace-normal break-words',
          'text-dark-950 hover:text-white hover:bg-primary-800 border-primary-800/50 bg-white/15 ease-out',
          icon ? 'px-3.5 pr-5 py-2.5' : '',
          buttonClassName
        )}
        onClick={() => onSelect(hint)}
        icon={icon}
        iconProps={{ className: 'text-primary-700 group-hover/button:text-white' }}
        data-testid={`ai-suggestion`}
      >
        <ReactMarkdown remarkPlugins={[gfm]} components={mdComponents}>
          {hint}
        </ReactMarkdown>
      </Button>
    </motion.div>
  );
};
