import React from 'react';

export const PageHeader = (props) => {
  return (
    <div>
      <div className={'flex items-center gap-x-6 mb-4'}>
        <h1 className='w-full bg-transparent text-2xl font-bold leading-none tracking-tight text-black md:text-3xl lg:text-4xl'>
          {props.title}
        </h1>
        <div>{props.actions}</div>
      </div>
      {props.subtitle ? (
        <p className='text-sm text-gray-500 max-w-[75%] mb-8'>{props.subtitle}</p>
      ) : null}
      {props.children}
    </div>
  );
};
