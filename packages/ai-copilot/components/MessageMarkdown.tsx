import React from 'react';
import { Button, Image } from '#/packages/ui';

export const mdComponents = {
  h1: ({ node, ...props }) => <h1 className={''} {...props} />,
  h2: ({ node, ...props }) => <h2 className={''} {...props} />,
  h3: ({ node, ...props }) => <h3 className={'text-sm'} {...props} />,
  h4: ({ node, ...props }) => <h4 className={''} {...props} />,
  h5: ({ node, ...props }) => <h5 className={''} {...props} />,
  h6: ({ node, ...props }) => <h6 className={''} {...props} />,
  p: ({ node, ...props }) => <p className={''} {...props} />,
  img: ({ node, ...props }) => <Image width={'100%'} src={props.src} alt={props.alt} />,
  span: ({ node, ...props }) => <span className={''} {...props} />,
  strong: ({ node, ...props }) => <strong className={'font-semibold text-dark-950'} {...props} />,
  b: ({ node, ...props }) => <b className={'text-dark-950'} {...props} />,
  ul: ({ node, ...props }) => <ul className={'list-disc pl-4 space-y-1 mt-1 !mb-1.5'} {...props} />,
  ol: ({ node, ...props }) => (
    <ol className={'list-decimal pl-4 space-y-1 mt-1 !mb-1.5'} {...props} />
  ),
  li: ({ node, ...props }) => <li className={''} {...props} />,
  td: ({ node, ...props }) => <td className={''} {...props} />,
  button: ({ node, ...props }) => <Button className={''} {...props} />,
  pre({ children }) {
    return children;
  }
};
