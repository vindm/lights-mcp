import Link from 'next/link';
import React, { useContext } from 'react';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';

interface InteractiveComponentProps {
  to?: string;
  text: string;
  isFolder: boolean;
}

const InteractiveComponent: React.FC<InteractiveComponentProps> = ({ to, text, isFolder }) => {
  const commonProps = {
    className: 'flex-1 text-black text-sm truncate'
  };

  const { closeSidebar } = useContext(LayoutContext);

  if (isFolder) {
    return <div {...commonProps}>{text}</div>;
  }

  return (
    <Link href={to || ''} {...commonProps} onClick={closeSidebar}>
      <div className='absolute inset-0' />
      {text}
    </Link>
  );
};

export default InteractiveComponent;
