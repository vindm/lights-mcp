import React from 'react';
import { Components } from 'react-markdown';
import { MessageTable } from '#/packages/ai-copilot/components/MessageTable';
import { Button, ButtonProps } from '#/packages/ui';
import { MessageLinkSource } from './MessageLinkSource';

export const mdComponents: Components = {
  h1: ({ node: _, ...props }) => (
    <h1 className={'text-[18px] leading-6 mt-6 first:mt-4 mb-2'} {...props} />
  ),
  h2: ({ node: _, ...props }) => (
    <h2 className={'text-[16px] leading-6 mt-6 mb-2 border-t pt-6'} {...props} />
  ),
  h3: ({ node: _, ...props }) => (
    <h3 className={'text-[14px] leading-6 mt-4 first:mt-2 mb-2'} {...props} />
  ),
  h4: ({ node: _, ...props }) => <h4 className={''} {...props} />,
  h5: ({ node: _, ...props }) => <h5 className={''} {...props} />,
  h6: ({ node: _, ...props }) => <h6 className={''} {...props} />,
  hr: ({ node: _, ...props }) => <hr className={'my-4'} {...props} />,
  p: ({ node: _, ...props }) => <p className={'my-1'} {...props} />,
  img: ({ node: _, ...props }) => (
    <img src={props.src} alt={props.alt} className={'max-w-[100px]'} />
  ),
  span: ({ node: _, ...props }) => <span className={''} {...props} />,
  strong: ({ node: _, ...props }) => (
    <strong className={'font-semibold text-dark-950'} {...props} />
  ),
  a: ({ node: _, ...props }) =>
    props.href?.startsWith('#') ? (
      <MessageLinkSource href={props.href} {...props} />
    ) : (
      <a {...props} />
    ),
  b: ({ node: _, ...props }) => <b className={'text-dark-950'} {...props} />,
  ul: ({ node: _, ...props }) => (
    <ul className={'list-disc pl-4 space-y-1.5 mt-2 !mb-2'} {...props} />
  ),
  ol: ({ node: _, ...props }) => (
    <ol className={'list-decimal pl-4 space-y-2 mt-2 !mb-2'} {...props} />
  ),
  table: ({ node: _, ...props }) => <MessageTable {...props} />,
  th: ({ node: _, ...props }) => (
    <th
      className={
        'border py-2 px-2 text-start bg-neutral-50 font-medium text-sm first:rounded-tl last:rounded-tr align-top'
      }
      {...props}
    />
  ),
  td: ({ node: _, ...props }) => (
    <td className={'border py-2 px-2 text-start break-all'} {...props} />
  ),
  li: ({ node: _, ...props }) => <li className={''} {...props} />,
  button: ({ node: _, ...props }) => <Button className={''} {...(props as ButtonProps)} />,
  pre({ children }) {
    return children;
  },
  blockquote: ({ node: _, ...props }) => (
    <blockquote
      className={
        'border-s-[3px] my-4 border-primary-800 pl-4 [ul+&]:mt-4 [h1+&]:mt-4 [h2+&]:mt-4 [h3+&]:mt-4 rounded-l-sm'
      }
      {...props}
    />
  )
};
