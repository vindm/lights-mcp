import { motion } from 'framer-motion';
import React from 'react';
import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';
import { mdComponents } from '#/packages/ai-copilot/components/MessageMarkdown';
import { Button, classNames } from '#/packages/ui';
import { UiSize } from '#/packages/ui/src/types';

export const Suggestion = (props: {
  size?: UiSize;
  hint: string;
  icon?: any;
  onSelect: (hint: string) => void;
  className?: string;
  buttonClassName?: string;
}) => {
  const { hint, icon, size = 'lg', onSelect, buttonClassName, ...rest } = props;

  return (
    <motion.div key={hint} {...rest}>
      <Button
        size={size}
        color={'white'}
        weight={'outline'}
        className={classNames(
          'text-xs font-normal rounded px-3 py-0.5 whitespace-normal break-words',
          'text-black  bg-white border-primary-600/20 ease-out font-medium',
          icon ? 'px-3 py-0.5 pr-5' : '',
          buttonClassName
        )}
        onClick={() => onSelect(hint)}
        icon={icon}
        iconProps={{ className: 'text-dark-700' }}
        data-testid={`ai-suggestion`}
      >
        <ReactMarkdown remarkPlugins={[gfm]} components={mdComponents}>
          {hint}
        </ReactMarkdown>
      </Button>
    </motion.div>
  );
};
