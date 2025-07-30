import React, { memo, useContext, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';
import { mdComponents } from '#/packages/ai-copilot/components/MessageMarkdown';
import { InlineArtifact } from '#/packages/ai-copilot/components/research/artifacts/InlineArtifact';
import {
  ParsedArtifact,
  processMessageWithArtifacts
} from '#/packages/ai-copilot/components/research/artifacts/utils';
import { ChatCanvasSize } from '#/packages/ai-copilot/components/research/ChatCanvasSize';
import { IChatMessageRole } from '#/packages/ai-copilot/types';

export const ChatMessageResponse = memo((props) => {
  const { message, inited, ...rest } = props;
  const { width } = useContext(ChatCanvasSize);

  const messageParts = useMemo(() => {
    if (message.role !== IChatMessageRole.ASSISTANT) {
      return [{ type: 'text', content: message.content } as ParsedArtifact];
    }
    const parts = processMessageWithArtifacts(message.content);

    return parts;
  }, [message.content, message.role]);

  return (
    <div {...rest} className={'leading-6'}>
      {messageParts.map((part, index) =>
        part.type === 'text' ? (
          <ChatMessageResponseText part={part} key={index} />
        ) : part.type === 'artifact' ? (
          <ChatMessageResponseArtifact part={part} inited={inited} key={index} width={width} />
        ) : null
      )}
    </div>
  );
});

export const ChatMessageResponseText = memo((props) => (
  <ReactMarkdown
    remarkPlugins={[gfm]}
    components={mdComponents}
    className={'[&>hr:last-child]:hidden'}
  >
    {props.part.content}
  </ReactMarkdown>
));

export const ChatMessageResponseArtifact = memo((props) => {
  const { part, inited, width } = props;

  const content = useMemo(() => {
    return JSON.stringify(part.attrs?.props || {}, null, 2);
  }, [part.attrs?.props]);

  return (
    <InlineArtifact {...part.attrs} loading={part.loading || !inited} width={width}>
      {content}
    </InlineArtifact>
  );
});
