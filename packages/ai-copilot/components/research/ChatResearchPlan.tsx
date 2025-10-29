import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { SubTask, Task } from '#/packages/ai-copilot/components/research/ChatResearchTask';
import { IChatExecutableTaskStatus } from '#/packages/ai-copilot/types';
import { Collapsible, classNames } from '#/packages/ui';

const ChatResearchPlanItem = (props: {
  item: any;
  inProgress: any;
  expanded?: true | undefined;
}) => {
  const { item, inProgress, expanded: initialExpanded = true } = props;

  const expandable = true;
  const [expanded, setExpanded] = useState((!inProgress || !expandable) && initialExpanded);
  const toggleExpanded = useCallback(() => setExpanded((expanded) => !expanded), [setExpanded]);

  const progressing = useMemo(() => {
    return item.children.filter((child) =>
      [IChatExecutableTaskStatus.PROGRESS].includes(child.status)
    );
  }, [item.children]);

  useEffect(() => {
    setExpanded((!inProgress || !expandable) && initialExpanded);
  }, [initialExpanded]);

  const children = expanded ? item.children : progressing;
  const isThinking =
    children.length && !progressing.length && item.status === IChatExecutableTaskStatus.PROGRESS;

  return (
    <div
      className={classNames(
        'flex flex-col shrink-0 relative z-10 bg-neutral-10 hover:bg-neutral-50 transition-colors rounded py-2.5 pr-4',
        expanded ? 'gap-2.5' : 'gap-1.5'
      )}
    >
      <Task
        item={item}
        expanded={expanded}
        expandable={expandable}
        onClick={expandable ? toggleExpanded : undefined}
      />

      <Collapsible
        expanded={(children.length && (expanded || inProgress)) || isThinking}
        className={'overflow-hidden'}
      >
        <ol
          className={classNames(
            'flex gap-2.5 flex-col list-decimal shrink-0',
            expanded ? '' : 'h-4 overflow-hidden'
          )}
        >
          {children.map((child) => (
            <li key={child.task_id} className={'w-full flex overflow-hidden'}>
              <SubTask child={child} inProgress={inProgress} expanded={expanded} />
            </li>
          ))}
          {isThinking && (
            <SubTask
              child={{
                task_id: 'system',
                status: IChatExecutableTaskStatus.PROGRESS,
                description: 'Thinking...'
              }}
              inProgress={inProgress}
              expanded={expanded}
            />
          )}
        </ol>
      </Collapsible>
    </div>
  );
};

export const ChatResearchPlan = (props) => {
  const { nodes, inProgress, className, expanded } = props;

  return (
    <div className={classNames('w-full relative', className)}>
      <div className={'absolute z-0 top-px bottom-px left-4 w-px bg-gray-100'} />
      <ol className={'flex flex-col gap-1.5 list-decimal w-full'}>
        <AnimatePresence initial={inProgress ? undefined : false}>
          {nodes.map((item) => (
            <motion.li
              key={item.task_id}
              layout
              className={'list-none'}
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1
              }}
              exit={{
                opacity: 0
              }}
            >
              <ChatResearchPlanItem item={item} inProgress={inProgress} expanded={expanded} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
};
