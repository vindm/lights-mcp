import React from 'react';
import Link from 'next/link';

interface InteractiveComponentProps {
  to?: string;
  text: string;
  isFolder: boolean;
}

const InteractiveComponent: React.FC<InteractiveComponentProps> = ({ to, text, isFolder }) => {
  const commonProps = {
    className: 'flex-1 text-black text-sm truncate'
  };

  if (isFolder) {
    return <div {...commonProps}>{text}</div>;
  }

  return (
    <Link href={to || ''} shallow {...commonProps}>
      <div className='absolute inset-0' />
      {text}
    </Link>
  );
};

export default InteractiveComponent;
