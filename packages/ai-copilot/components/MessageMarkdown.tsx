import React from 'react';
import { MessageTable } from '#/packages/ai-copilot/components/MessageTable';
import { Button } from '#/packages/ui';

export const mdComponents = {
  h1: ({ node, ...props }) => (
    <h1 className={'text-[18px] leading-6 mt-6 first:mt-2 mb-2'} {...props} />
  ),
  h2: ({ node, ...props }) => (
    <h2 className={'text-[16px] leading-6 mt-6 first:mt-2 mb-2'} {...props} />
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
