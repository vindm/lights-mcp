import React, { memo, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';
import { mdComponents } from '#/packages/ai-copilot/components/MessageMarkdown';
import { InlineArtifact } from '#/packages/ai-copilot/components/research/artifacts/InlineArtifact';
import {
  ParsedArtifact,
  processMessageWithArtifacts
} from '#/packages/ai-copilot/components/research/artifacts/utils';
import { MessageContextProvider } from '#/packages/ai-copilot/components/research/MessageContext';
import { IChatMessageRole } from '#/packages/ai-copilot/types';

export const ChatMessageResponse = memo((props) => {
  const { message, inited, width, ...rest } = props;

  const messageParts = useMemo(() => {
    if (message.role !== IChatMessageRole.ASSISTANT) {
      return [{ type: 'text', content: message.content } as ParsedArtifact];
    }

    const parts = processMessageWithArtifacts(message.content);

    return parts;
  }, [message.content, message.role]);

  return (
    <MessageContextProvider message={message}>
      <div {...rest} className={'leading-6'}>
        {messageParts.map((part, index) =>
          part.type === 'text' && part?.content ? (
            <ChatMessageResponseText part={part} key={index} />
          ) : part.type === 'visualization' ? (
            <ChatMessageResponseArtifact part={part} inited={inited} key={index} width={width} />
          ) : null
        )}
      </div>
    </MessageContextProvider>
  );
});

export const ChatMessageResponseText = memo((props) => (
  <ReactMarkdown
    remarkPlugins={[gfm]}
    components={mdComponents}
    className={'[&>hr:last-child]:hidden inline empty:hidden'}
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
