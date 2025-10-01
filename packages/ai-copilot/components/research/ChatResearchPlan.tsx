import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { SubTask, Task } from '#/packages/ai-copilot/components/research/ChatResearchTask';
import { IChatExecutableTaskStatus } from '#/packages/ai-copilot/types';
import { classNames } from '#/packages/ui';

const ChatResearchPlanItem = (props: {
  index: any;
  item: any;
  inProgress: any;
  expanded?: true | undefined;
}) => {
  const { index, item, inProgress, expanded: initialExpanded = true } = props;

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

  return (
    <div className={'flex flex-col shrink-0 relative z-10'}>
      <Task
        index={index}
        item={item}
        inProgress={Boolean(item.children.length)}
        expanded={expanded}
        expandable={expandable}
        onClick={expandable ? toggleExpanded : undefined}
      />

      <ol className={'flex flex-col list-decimal shrink-0'}>
        <AnimatePresence initial={inProgress ? undefined : false}>
          {(expanded ? item.children : progressing).map((child) => (
            <motion.li
              layout
              key={child.task_id}
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: 'auto',
                opacity: 1,
                transition: {
                  opacity: { delay: 0.1 }
                }
              }}
              exit={{
                height: 0,
                opacity: 0
              }}
              className={'w-full flex'}
            >
              <SubTask child={child} inProgress={inProgress} expanded={expanded} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
};

export const ChatResearchPlan = (props) => {
  const { nodes, inProgress, className, expanded } = props;

  return (
    <ol className={classNames('flex flex-col list-decimal w-full', className)}>
      <AnimatePresence initial={inProgress ? undefined : false}>
        {nodes.map((item, j) => (
          <motion.li
            layout
            key={j}
            className={
              'flex flex-col relative w-full '
              // + 'before:absolute before:z-0 before:content-[""] before:-inset-2 before:top-4 before:-bottom-2 before:bg-neutral-50/50 before:rounded'
            }
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: 'auto',
              opacity: 1,
              transition: {
                opacity: { delay: 0.1 }
              }
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: {
                height: { delay: 0.1 }
              }
            }}
          >
            <ChatResearchPlanItem
              index={j}
              item={item}
              inProgress={inProgress}
              expanded={expanded}
            />
          </motion.li>
        ))}
      </AnimatePresence>
    </ol>
  );
};
