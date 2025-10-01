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

  return (
    <div
      className={
        'flex flex-col gap-2 shrink-0 relative z-10 bg-dark-10 border border-dark-50 rounded py-2 pr-4'
      }
    >
      <Task
        item={item}
        inProgress={Boolean(item.children.length)}
        expanded={expanded}
        expandable={expandable}
        onClick={expandable ? toggleExpanded : undefined}
      />

      {children.length ? (
        <ol
          className={classNames(
            'flex gap-2 flex-col list-decimal shrink-0',
            expanded ? '' : 'h-4 overflow-hidden'
          )}
        >
          <AnimatePresence initial={inProgress ? undefined : false}>
            {children.map((child) => (
              <motion.li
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
                className={'w-full flex overflow-hidden'}
              >
                <SubTask child={child} inProgress={inProgress} expanded={expanded} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      ) : null}
    </div>
  );
};

export const ChatResearchPlan = (props) => {
  const { nodes, inProgress, className, expanded } = props;

  return (
    <div className={'w-full relative'}>
      <div className={'absolute z-0 top-0 bottom-0 left-[16px] w-px bg-dark-50'} />
      <ol className={classNames('flex flex-col gap-2 list-decimal w-full', className)}>
        <AnimatePresence initial={inProgress ? undefined : false}>
          {nodes.map((item, j) => (
            <motion.li
              key={j}
              layout
              className={'flex flex-col overflow-hidden relative w-full '}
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
            >
              <ChatResearchPlanItem item={item} inProgress={inProgress} expanded={expanded} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
};
