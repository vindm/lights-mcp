import React from 'react';

export const PageHeader: React.FC<{
  title: React.ReactNode;
  actions?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
}> = (props) => {
  return (
    <div>
      <div className={'flex flex-1 items-center gap-x-6 mb-4'}>
        <div className={'flex flex-1 w-full justify-between'}>
          {typeof props.title === 'string' ? (
            <h1 className='w-full bg-transparent font-bold leading-none tracking-tight text-black text-2xl md:text-3xl lg:text-4xl'>
              {props.title}
            </h1>
          ) : (
            props.title
          )}
          <div>{props.actions}</div>
        </div>
      </div>
      {typeof props.subtitle === 'string' ? (
        <p className='text-sm font-medium text-gray-600 max-w-[75%] mb-8'>{props.subtitle}</p>
      ) : (
        props.subtitle
      )}
      {props.children}
    </div>
  );
};
