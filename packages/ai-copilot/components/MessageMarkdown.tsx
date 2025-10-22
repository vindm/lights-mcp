import { ParentSize } from '@visx/responsive';
import React, { useContext, useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { MessageTable } from '#/packages/ai-copilot/components/MessageTable';
import { Button, Modal } from '#/packages/ui';
import { ChatArtifactType, InlineArtifactContent } from './research/artifacts/InlineArtifact';
import { MessageContext } from './research/MessageContext';

export const mdComponents = {
  h1: ({ node, ...props }) => (
    <h1 className={'text-[18px] leading-6 mt-6 first:mt-4 mb-2'} {...props} />
  ),
  h2: ({ node, ...props }) => (
    <h2
      className={'text-[16px] leading-6 mt-6 first:mt-2 mb-2 border-t pt-6 first:pt-2'}
      {...props}
    />
  ),
  h3: ({ node, ...props }) => (
    <h3 className={'text-[14px] leading-6 mt-4 first:mt-2 mb-2'} {...props} />
  ),
  h4: ({ node, ...props }) => <h4 className={''} {...props} />,
  h5: ({ node, ...props }) => <h5 className={''} {...props} />,
  h6: ({ node, ...props }) => <h6 className={''} {...props} />,
  hr: ({ node, ...props }) => <hr className={'my-4'} {...props} />,
  p: ({ node, ...props }) => <p className={'my-1'} {...props} />,
  img: ({ node, ...props }) => <img src={props.src} alt={props.alt} className={'max-w-[100px]'} />,
  span: ({ node, ...props }) => <span className={''} {...props} />,
  strong: ({ node, ...props }) => <strong className={'font-semibold text-dark-950'} {...props} />,
  a: ({ node, ...props }) =>
    props.href.startsWith('#') ? <MessageLinkSource {...props} /> : <a {...props} />,
  b: ({ node, ...props }) => <b className={'text-dark-950'} {...props} />,
  ul: ({ node, ...props }) => <ul className={'list-disc pl-4 space-y-1.5 mt-2 !mb-2'} {...props} />,
  ol: ({ node, ...props }) => (
    <ol className={'list-decimal pl-4 space-y-2 mt-2 !mb-2'} {...props} />
  ),
  table: ({ node, ...props }) => <MessageTable {...props} />,
  th: ({ node, ...props }) => (
    <th
      className={
        'border py-2 px-2 text-start bg-neutral-50 font-medium text-sm first:rounded-tl last:rounded-tr align-top'
      }
      {...props}
    />
  ),
  td: ({ node, ...props }) => <td className={'border py-2 px-2 text-start break-all'} {...props} />,
  li: ({ node, ...props }) => <li className={''} {...props} />,
  button: ({ node, ...props }) => <Button className={''} {...props} />,
  pre({ children }) {
    return children;
  },
  blockquote: ({ node, ...props }) => (
    <blockquote
      className={
        'border-s-[3px] my-4 border-primary-800 pl-4 [ul+&]:mt-4 [h1+&]:mt-4 [h2+&]:mt-4 [h3+&]:mt-4 rounded-l-sm'
      }
      {...props}
    />
  )
};

const MessageLinkSource = (props) => {
  const { message, artifactsMap, showArtifacts } = useContext(MessageContext);

  const ids = props.href.replace('#', '').split(',');
  const artifacts = ids.map((id) => artifactsMap.get(id));

  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);

  if (!artifacts.length) {
    return null;
  }

  const artifact = artifacts[index];

  return (
    <DialogTrigger onOpenChange={setShown} isOpen={shown}>
      <Button
        weight={'solid'}
        color={'neutral'}
        className={
          'py-px px-2 rounded-full whitespace-nowrap text-dark-800 font-medium text-[10px] leading-3 gap-0 overflow-hidden text-ellipsis'
        }
      >
        {artifacts ? (
          <>
            <span className={'overflow-hidden inline-flex max-w-[100px]'}>
              <span className={'overflow-ellipsis overflow-hidden'}>
                {artifacts[0]?.title || 'Source'}
              </span>
            </span>
            {artifacts[1] ? (
              <span className={'overflow-hidden'}> +{artifacts.length - 1}</span>
            ) : null}
          </>
        ) : (
          'source'
        )}
      </Button>
      <Modal size={'8xl '} title={artifact?.title} bodyClassName={'overflow-auto'}>
        <div className=' flex flex-col gap-8 pr-8'>
          <p className={'bg-neutral-50 p-4 rounded max-w-6xl text-sm leading-5'}>
            {artifact?.summary}
          </p>
          <ParentSize key={artifact?.id}>
            {(parent) => (
              <InlineArtifactContent
                expanded
                type={ChatArtifactType.TABLE}
                data={artifact?.result?.data}
                width={parent.width}
              />
            )}
          </ParentSize>
        </div>
      </Modal>
    </DialogTrigger>
  );
};
