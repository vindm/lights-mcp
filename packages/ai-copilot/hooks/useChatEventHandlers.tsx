import { useQueryClient } from '@tanstack/react-query';
import { parse } from 'best-effort-json-parser';
import { usePathname } from 'next/navigation';
import React, {
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react';
import {
  IChat,
  IChatExecutableTask,
  IChatExecutableTaskStatus,
  IChatMessage,
  IChatMessageRole,
  IChatState
} from '#/packages/ai-copilot/types';
import { UserPreferencesContext } from '#/src/libs/session/user/UserPreferencesProvider';

export type Envelope = { id?: string; t?: string; d?: any; cid?: string; mid?: string };

const useDrainStatusQueue = (msgId) => {
  const statusQueue = useRef<string[]>([]);
  const intervalRef = useRef<number | null>(null);

  const reset = () => {
    intervalRef.current && clearInterval(intervalRef.current);
    intervalRef.current = null;
    statusQueue.current = [];
  };

  const drainStatusQueue = useCallback(
    (setChatState: React.Dispatch<React.SetStateAction<IChatState>>) => {
      if (intervalRef.current || statusQueue.current.length === 0) return;

      intervalRef.current = setInterval(
        () => {
          const next = statusQueue.current.shift();

          if (next) {
            setChatState((prev) => {
              return { ...prev, status: next };
            });
          }

          if (statusQueue.current.length === 0) {
            reset();
          }
        },
        5000 + Math.random() * 2000
      );
    },
    []
  );

  useEffect(() => reset, [msgId]);

  return { statusQueue, drainStatusQueue };
};

export const useChatEventHandlers = (props: {
  chatId: IChat['id'];
  msgId: IChatMessage['id'];
  setChatState: React.Dispatch<React.SetStateAction<IChatState>>;
  setMessages: Dispatch<SetStateAction<IChatMessage[]>>;
  setIsNewChat: Dispatch<SetStateAction<boolean>>;
  onChatTitleUpdate: (chatId: IChat['id'], title: string) => Promise<void>;
}) => {
  const { msgId, chatId, setChatState, setMessages, setIsNewChat, onChatTitleUpdate } = props;

  const queryClient = useQueryClient();

  const pathname = usePathname();

  const { statusQueue, drainStatusQueue } = useDrainStatusQueue(msgId);

  const [isMessageComplete, setIsMessageComplete] = useState(true);

  const responseMessage = useRef<IChatMessage | null>(null);
  const setResponseMessage = useCallback(
    (setter) => {
      return setMessages((prev) => {
        return prev
          .map((m) => {
            if (m.id === responseMessage.current?.id) {
              responseMessage.current = setter(m);
              return responseMessage.current;
            }
            return m;
          })
          .filter(Boolean);
      });
    },
    [setMessages]
  );

  const { adsAccountIds, researchEffort } = useContext(UserPreferencesContext);
  const start = useCallback(() => {
    setIsMessageComplete(false);

    const msg: IChatMessage = {
      id: msgId,
      role: IChatMessageRole.ASSISTANT,
      content: '',
      context: {
        adsAccountIds,
        researchEffort
      },
      status: 'pending'
    };

    setMessages((prevMessages: IChatMessage[]) => [...prevMessages, msg]);
    responseMessage.current = msg;

    return responseMessage.current;
  }, [msgId, setMessages, setIsMessageComplete, adsAccountIds, researchEffort]);

  const handle = useCallback(
    (envelope: Envelope) => {
      if (envelope.cid !== chatId) {
        return;
      }

      switch (envelope.t) {
        case 'start_chat': {
          // optional: server can send an explicit completion event
          setChatState((prev) => ({ ...prev, status: 'Thinking' }));
          setIsMessageComplete(false);
          break;
        }

        case 'complete_chat': {
          // optional: server can send an explicit completion event
          setChatState((prev) => ({ ...prev, status: null }));

          setIsMessageComplete(true);

          queryClient.invalidateQueries({ queryKey: ['global-chats'] });
          queryClient.invalidateQueries({ queryKey: ['chat', envelope.cid] });

          if (pathname === '/research') {
            window.history.replaceState({}, '', `/research/${envelope.cid}`);
          }

          setIsNewChat(false);

          break;
        }

        case 'chat_state': {
          const s: Partial<IChatState> = envelope.d;

          setChatState((prev) => ({ ...prev, ...s }));
          break;
        }

        case 'chat_title': {
          const s: Partial<IChatState> = envelope.d;

          onChatTitleUpdate?.(envelope.cid, s.title);

          break;
        }

        case 'status': {
          const stage: string = envelope.d[0];
          const incoming: Partial<IChatState['status'] | IChatState['status'][]> = envelope.d[1];
          const statuses = (Array.isArray(incoming) ? incoming : [incoming]).filter(
            (status) => typeof status === 'string'
          );

          setChatState((prev) => ({ ...prev, stage }));

          statusQueue.current.push(...statuses);

          drainStatusQueue(setChatState);
          break;
        }

        case 'complete_research': {
          const state: any = envelope.d ?? {};

          setResponseMessage((prev) => ({
            ...prev,
            ...state
          }));

          break;
        }

        case 'token': {
          // message content delta token
          const delta = String(envelope.d ?? '');

          setResponseMessage((prev) => ({
            ...prev,
            content:
              ((prev.content || (prev.report?.title && `# ${prev.report?.title}`)) ?? '') + delta
          }));

          break;
        }

        case 'section': {
          // message content delta token
          const delta = String(envelope.d?.delta ?? '');

          setResponseMessage((prev) => {
            const sections = [...(prev.report?.sections || [])];

            sections[envelope.d.section] = {
              ...sections[envelope.d.section],
              content: (sections[envelope.d.section]?.content || '') + delta
            };

            const content = [
              prev.report?.title && `# ${prev.report?.title}`,
              ...sections.map((s) => s.content)
            ].join('\n');

            return {
              ...prev,
              report: {
                ...prev.report,
                sections
              },
              content
            };
          });

          break;
        }

        case 'plan_token': {
          // message plan delta token
          const delta = String(envelope.d ?? '');

          setResponseMessage((prev) => {
            const tasksStream = (prev.tasksStream ?? '') + delta;
            const cleaned = tasksStream
              .replace(/\\"/g, '"')
              .replace(/,\s*}/g, '}')
              .replace(/,\s*]/g, ']');

            const parsedTasks: null | IChatExecutableTask[] = parse(cleaned);

            const nextTasks = parsedTasks?.map((task) => ({
              ...task,
              status: IChatExecutableTaskStatus.PENDING
            }));

            return {
              ...prev,
              tasksStream,
              tasks: nextTasks || prev.tasks || []
            };
          });

          break;
        }

        case 'report_plan_token': {
          const delta = String(envelope.d ?? '');

          setResponseMessage((prev) => {
            const stream = (prev.reportStream ?? '') + delta;
            const cleaned = stream
              .replace(/\\"/g, '"')
              .replace(/,\s*}/g, '}')
              .replace(/,\s*]/g, ']');

            const parsed: null = parse(cleaned);

            const nextReport = parsed;

            return {
              ...prev,
              reportStream: stream,
              report: nextReport || prev.report || { title: '', sections: [] }
            };
          });

          break;
        }

        case 'content': {
          // message content
          const content = String(envelope.d ?? '');

          setResponseMessage((prev) => ({
            ...prev,
            content
          }));

          break;
        }

        case 'task': {
          // research task
          const task: IChatExecutableTask = envelope.d;

          setResponseMessage((prev) => {
            const nextTasks = (prev.tasks || []).some(
              (prevTask) => prevTask.task_id === task.task_id
            )
              ? (prev.tasks || []).map((prevTask) =>
                  prevTask.task_id === task.task_id ? task : prevTask
                )
              : [...(prev.tasks || []), task];

            return {
              ...prev,
              tasks: nextTasks
            };
          });

          break;
        }

        case 'hints': {
          // quick replies / suggestions array
          const hints: string[] = Array.isArray(envelope.d) ? envelope.d : [];

          setResponseMessage((prev) => ({
            ...prev,
            hints
          }));

          break;
        }

        case 'related_topics': {
          // quick replies / suggestions array
          const relatedTopics: string[] = Array.isArray(envelope.d) ? envelope.d : [];

          setResponseMessage((prev) => ({
            ...prev,
            relatedTopics
          }));

          break;
        }

        default: {
          // ignore unknown types or log
          console.error('Unknown event type:', envelope.t, envelope);
        }
      }
    },
    [statusQueue, drainStatusQueue, setIsMessageComplete, setResponseMessage, setChatState]
  );

  const complete = useCallback(() => {
    setIsMessageComplete(true);

    setResponseMessage(() => null);
  }, [setIsMessageComplete, setResponseMessage]);

  return {
    responseMessage: responseMessage.current,
    isMessageComplete,
    start,
    handle,
    complete
  };
};
