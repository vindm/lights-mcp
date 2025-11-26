import { MagnifyingGlassIcon } from '@heroicons/react/20/solid';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { differenceInSeconds, formatDistance } from 'date-fns';
import React, { useContext, useMemo, useState } from 'react';
import { CollapsibleChatResearchPlan } from '#/packages/ai-copilot/components/research/ChatResearchPlan';
import { ChatStateStatus } from '#/packages/ai-copilot/components/research/ChatState';
import {
  IChatExecutableTask,
  IChatExecutableTaskStatus,
  IChatStage
} from '#/packages/ai-copilot/types';
import { DropdownButton, Progressbar, classNames, pluralize } from '#/packages/ui';
import { useFakeProgress } from '#/packages/ui/src/components/ProgressBar/useFakeProgress';
import { ChatWithDataContext } from '../ChatWithDataContext';

const EMPTY_TASKS: IChatExecutableTask[] = [];

export const ChatStateWithResearch = (props: {
  tasks?: IChatExecutableTask[];
  stage: string;
  status?: string;
  startedAt?: string;
  completedAt?: string;
  loading?: boolean;
  hasResponse?: boolean;
}) => {
  let { tasks = EMPTY_TASKS } = props;
  tasks = tasks || EMPTY_TASKS;

  const { status, startedAt, completedAt, hasResponse } = props;

  const { shared } = useContext(ChatWithDataContext);

  const inProgress = tasks.length > 0 && !completedAt;

  const [planExpanded, setPlanExpanded] = useState(false);

  const isExecuting = props.stage === IChatStage.SUPERVISOR;

  const totalTasks = isExecuting ? tasks?.length : 0;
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

  const completedNodes = useMemo(
    () =>
      rootNodes.filter((item) =>
        [IChatExecutableTaskStatus.COMPLETED, IChatExecutableTaskStatus.FAILED].includes(
          item.status
        )
      ),
    [rootNodes]
  );

  let durationLabel;

  if (startedAt && completedAt) {
    const duration = differenceInSeconds(new Date(completedAt), new Date(startedAt));
    durationLabel = formatDistance(0, duration * 1000, { includeSeconds: true });
  }

  // const subtask = useMemo(
  //   () =>
  //     rootNodes
  //       .find((node) => node.status === IChatExecutableTaskStatus.PROGRESS)
  //       ?.children.find((node) => node.status === IChatExecutableTaskStatus.PROGRESS) || {
  //       task_id: 'think',
  //       status: IChatExecutableTaskStatus.PROGRESS,
  //       description: 'Planing next move'
  //     },
  //   [rootNodes]
  // );

  if (!rootNodes.length && !status) {
    return null;
  }

  return (
    <div className={'flex flex-col'}>
      {completedAt || !status ? null : (
        <div
          className={classNames(
            'flex flex-col gap-2 transition-all',
            'py-2 text-xs shrink-0 pl-2 -ml-2 pr-2 pt-4 pb-0',
            inProgress ? 'sticky top-0 z-50 bg-white' : ''
          )}
        >
          <div className={'flex justify-between items-center'}>
            <ChatStateStatus
              status={
                !completedAt && rootNodes?.length
                  ? props.stage === IChatStage.PLANNER
                    ? 'Planing research steps'
                    : 'Researching'
                  : status === 'Researching'
                    ? 'Analysing'
                    : status
              }
              progress={progress}
              loading={props.completedAt}
              statusClassName={completedAt ? 'text-xs' : ''}
            />
            {rootNodes.length && rootNodes.length !== completedNodes.length ? (
              <DropdownButton
                key={'chev'}
                isOpen={planExpanded}
                color={'primary'}
                weight={'inline'}
                noBorder
                withChevron
                className={
                  'mr-2 p-0 text-dark-800 shrink-0 self-start flex items-start gap-2 min-h-7 leading-5'
                }
                children={
                  isExecuting && completedNodes.length
                    ? `${completedNodes.length}/${rootNodes.length} ${pluralize(completedNodes.length, 'step')} completed`
                    : `${rootNodes.length} ${pluralize(completedNodes.length, 'step')}`
                }
                onClick={() => setPlanExpanded((prev) => !prev)}
              />
            ) : null}
          </div>
          {inProgress && isExecuting ? (
            <Progressbar className='flex-1 rounded-full' percentage={progress} disablePulse fake />
          ) : null}
        </div>
      )}

      <CollapsibleChatResearchPlan
        icon={completedAt ? MagnifyingGlassIcon : CheckCircleIcon}
        label={
          completedAt
            ? shared
              ? 'Research completed'
              : `Research completed in ${durationLabel}`
            : null
        }
        expanded={planExpanded}
        onExpanded={setPlanExpanded}
        inProgress={inProgress}
        nodes={rootNodes}
      />

      {/*{!completedAt && inProgress && !planExpanded && subtask ? (*/}
      {/*  <Button*/}
      {/*    weight={'ghost'}*/}
      {/*    color={'neutral'}*/}
      {/*    key={subtask.task_id}*/}
      {/*    flex={false}*/}
      {/*    className={'-ml-2 mt-4 px-0 whitespace-normal text-left'}*/}
      {/*    onClick={() => setPlanExpanded(true)}*/}
      {/*  >*/}
      {/*    <SubTask child={subtask} expanded inProgress />*/}
      {/*  </Button>*/}
      {/*) : null}*/}

      {completedAt && !hasResponse ? (
        <ChatStateStatus
          status={
            !completedAt && rootNodes?.length
              ? 'Researching'
              : status === 'Researching'
                ? 'Analysing'
                : status
          }
          progress={progress}
          loading={props.completedAt}
          statusClassName={completedAt ? 'text-xs' : ''}
          className={'mt-4'}
        />
      ) : null}
    </div>
  );
};

const parseItemId = (id) => {
  const parts = id.split(':');

  if (parts.length === 1) {
    return [null, parts[0]];
  }

  return [parts.slice(0, -1).join(':'), parts.slice(-1)[0]];
};
