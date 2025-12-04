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
        noBorder
        className={classNames(
          'flex flex-col bg-neutral-50 rounded-2xl overflow-hidden',
          'py-2 cursor-pointer hover:bg-neutral-100 [&>p]:m-0',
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
