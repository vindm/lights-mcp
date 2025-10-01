import React, { useContext } from 'react';
import { ChatCanvasSize } from '#/packages/ai-copilot/components/research/ChatCanvasSize';

export const MessageTable = (props) => {
  const { width } = useContext(ChatCanvasSize);

  return (
    <div
      className={`relative overflow-x-auto no-scrollbar pr-10 mt-1 mb-4`}
      style={{
        width: `calc(${width}px)`,
        transform: `translateX(-${(width - 736) / 2}px)`,
        paddingLeft: `${(width - 736) / 2}px`
      }}
    >
      <table className={'w-max rounded overflow-hidden'} {...props} />
    </div>
  );
};
