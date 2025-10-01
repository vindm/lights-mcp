import { MagnifyingGlassIcon } from '@heroicons/react/20/solid';
import { differenceInSeconds, formatDistance } from 'date-fns';
import { AnimatePresence } from 'framer-motion';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { ChatResearchPlan } from '#/packages/ai-copilot/components/research/ChatResearchPlan';
import { ChatState } from '#/packages/ai-copilot/components/research/ChatState';
import { IChatExecutableTask, IChatExecutableTaskStatus } from '#/packages/ai-copilot/types';
import { Collapsible, DropdownButton, classNames } from '#/packages/ui';
import { useFakeProgress } from '#/packages/ui/src/components/ProgressBar/useFakeProgress';
import { ChatWithDataContext } from '../ChatWithDataContext';

const EMPTY_TASKS: IChatExecutableTask[] = [];

export const ChatStateWithResearch = (props: {
  tasks?: IChatExecutableTask[];
  status?: string;
  startedAt?: string;
  completedAt?: string;
  hasResponse?: boolean;
}) => {
  let { tasks = EMPTY_TASKS } = props;
  const { status, startedAt, completedAt, hasResponse } = props;

  const { shared } = useContext(ChatWithDataContext);

  tasks = tasks || [];

  const inProgress = tasks.length && !completedAt;

  const [expanded, setExpanded] = useState(inProgress);

  useEffect(() => {
    setExpanded(inProgress);
  }, [inProgress]);

  const totalTasks = tasks?.length;
  const completedTasks = tasks?.filter(
    (t) => t.status === IChatExecutableTaskStatus.COMPLETED
  ).length;
  const realProgress = totalTasks ? completedTasks / totalTasks : 0;

  const progress = useFakeProgress({
    stage: completedTasks + 1,
    totalStages: totalTasks,
    stageTime: 1000,
    realProgress: realProgress * 100
  });

  const rootNodes = useMemo(
    () =>
      tasks
        .filter((item) => item.task_id && !item.task_id?.includes(':'))
        .sort((a, b) => (parseItemId(a.task_id)[1] - parseItemId(b.task_id)[1] > 0 ? 1 : -1))
        .map((item) => ({
          ...item,
          children: tasks
            .filter(
              (subitem) => subitem.task_id && parseItemId(subitem.task_id)[0] === item.task_id
            )
            .sort((a, b) => (parseItemId(a.task_id)[1] - parseItemId(b.task_id)[1] > 0 ? 1 : -1))
        })),
    [tasks]
  );

  let durationLabel;

  if (startedAt && completedAt) {
    const duration = differenceInSeconds(new Date(completedAt), new Date(startedAt));
    durationLabel = formatDistance(0, duration * 1000, { includeSeconds: true });
  }

  return (
    <AnimatePresence>
      {rootNodes.length || status ? (
        <div className={'flex flex-col'}>
          <div className={'flex flex-col items-start'}>
            {completedAt ? (
              <DropdownButton
                key={'chev'}
                isOpen={expanded}
                color={'primary'}
                weight={'inline'}
                noBorder
                className={'my-2 p-0 text-dark-800 gap-2'}
                children={shared ? 'Research completed' : `Research completed in ${durationLabel}`}
                onClick={() => setExpanded((prev) => !prev)}
                icon={MagnifyingGlassIcon}
                toggleIconProps={{
                  className: classNames('p-0 text-dark-800 -rotate-90', expanded ? 'rotate-0' : '')
                }}
                withChevron
              />
            ) : null}

            {(completedAt && hasResponse) || !status ? null : (
              <ChatState
                progress={progress}
                completedAt={completedAt}
                status={completedAt && hasResponse ? null : status}
                className={'w-full my-2 text-xs'}
                statusClassName={completedAt ? 'text-xs' : ''}
                inProgress={inProgress}
              />
            )}
          </div>

          <Collapsible
            expanded={expanded}
            animatePresenceProps={{ presenceAffectsLayout: true }}
            className={'overflow-hidden w-full'}
            duration={tasks.length * 0.01}
            exitDuration={tasks.length * 0.01}
          >
            <ChatResearchPlan
              expanded={expanded}
              nodes={rootNodes}
              inProgress={inProgress}
              className={classNames(
                'w-full',
                inProgress ? 'py-2' : 'border-y border-y-gray-200 py-4 mt-0'
              )}
            />
          </Collapsible>
        </div>
      ) : null}
    </AnimatePresence>
  );
};

const parseItemId = (id) => {
  const parts = id.split(':');

  if (parts.length === 1) {
    return [null, parts[0]];
  }

  return [parts.slice(0, -1).join(':'), parts.slice(-1)[0]];
};
