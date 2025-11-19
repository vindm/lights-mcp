import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SubTask, Task } from '#/packages/ai-copilot/components/research/ChatResearchTask';
import { IChatExecutableTask, IChatExecutableTaskStatus } from '#/packages/ai-copilot/types';
import { Collapsible, DropdownButton, DropdownButtonProps, classNames } from '#/packages/ui';

function scrollElementIntoViewIfNeeded(element) {
  const rect = element.getBoundingClientRect();
  const isVisible =
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= window.innerHeight - 126 &&
    rect.right <= window.innerWidth;

  if (!isVisible) {
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

const ChatResearchPlanItem = (props: {
  item: any;
  inProgress: any;
  expanded?: true | undefined;
  thinking?: true | undefined;
}) => {
  const { item, inProgress, expanded: initialExpanded = true } = props;

  const expandable = true;
  const [expanded, setExpanded] = useState<boolean>(initialExpanded);
  const toggleExpanded = useCallback(() => setExpanded((expanded) => !expanded), [setExpanded]);

  const progressing = useMemo(() => {
    return item.children.filter((child) =>
      [IChatExecutableTaskStatus.PROGRESS].includes(child.status)
    );
  }, [item.children]);

  useEffect(() => {
    setExpanded(initialExpanded);
  }, [initialExpanded]);

  const ref = useRef(null);
  useEffect(() => {
    if (expanded) {
      setTimeout(() => {
        ref.current && scrollElementIntoViewIfNeeded(ref.current);
      }, 1000);
    }
  }, [expanded]);

  const children = expanded ? item.children : progressing;
  const thinking =
    false &&
    children.length &&
    !progressing.length &&
    item.status === IChatExecutableTaskStatus.PROGRESS;

  return (
    <div
      ref={ref}
      className={classNames(
        'flex flex-col shrink-0 relative z-10 bg-dark-400/5 hover:bg-dark-400/10 transition-colors rounded py-2.5 pr-4',
        expanded ? 'gap-2.5 bg-dark-400/10' : 'gap-1.5'
      )}
    >
      <Task
        item={item}
        expanded={expanded}
        expandable={expandable}
        onClick={expandable ? toggleExpanded : undefined}
      />

      <Collapsible
        expanded={children.length && (expanded || thinking)}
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
          {thinking && (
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
  const { nodes, inProgress, className } = props;

  return (
    <div className={classNames('w-full relative', className)}>
      <div className={'absolute z-0 top-px bottom-px left-4 -translate-x-px w-px bg-gray-100'} />

      <ol className={'flex flex-col list-decimal w-full gap-px'}>
        <AnimatePresence initial={inProgress ? undefined : false}>
          {nodes
            // .filter((item) =>
            //   [IChatExecutableTaskStatus.PENDING, IChatExecutableTaskStatus.PROGRESS].includes(
            //     item.status
            //   )
            // )
            .map((item) => (
              <motion.li
                key={item.task_id}
                layout
                className={'list-none'}
                initial={{
                  opacity: 0,
                  height: 0
                }}
                animate={{
                  opacity: 1,
                  height: 'auto'
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                  transition: {
                    delay: 2
                  }
                }}
              >
                <ChatResearchPlanItem item={item} inProgress={inProgress} expanded={false} />
              </motion.li>
            ))}
        </AnimatePresence>
      </ol>
    </div>
  );
};

export const CollapsibleChatResearchPlan: React.FC<{
  icon: DropdownButtonProps['icon'];
  label: DropdownButtonProps['children'];
  nodes: IChatExecutableTask[];
  expanded: boolean;
  onExpanded: (expanded: boolean) => void;
  inProgress: boolean;
}> = (props) => {
  const { icon, label, nodes, expanded, onExpanded, inProgress } = props;

  return (
    <div className={'flex flex-col'}>
      {label ? (
        <DropdownButton
          key={'chev'}
          noBorder
          withChevron
          color={'primary'}
          weight={'inline'}
          isOpen={expanded}
          className={'my-2 p-0 text-dark-800 gap-2 shrink-0 self-start'}
          icon={icon}
          toggleIconProps={{ className: 'p-0 text-dark-800' }}
          onClick={() => onExpanded(!expanded)}
        >
          {label}
        </DropdownButton>
      ) : null}
      <Collapsible
        expanded={expanded}
        animatePresenceProps={{ presenceAffectsLayout: true }}
        className={'overflow-hidden -ml-2'}
        duration={nodes.length * 0.02}
        exitDuration={nodes.length * 0.02}
      >
        <ChatResearchPlan
          key={'plan'}
          nodes={nodes}
          expanded={false}
          inProgress={inProgress}
          className={classNames(
            'w-full relative py-2',
            inProgress ? '' : 'border-y border-y-gray-100 mt-0'
          )}
        />
      </Collapsible>
    </div>
  );
};
