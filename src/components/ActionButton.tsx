import React from 'react';
import { Button, ButtonProps, Spinner } from '#/packages/ui';

export interface ActionButtonProps extends ButtonProps {
  label: React.ReactNode;
  message: React.ReactNode;
}

export const ActionButton: React.FC<ActionButtonProps> = (props) => {
  const { label, message, ...rest } = props;

  return (
    <Button
      color={'tertiary'}
      size={'lg'}
      className={
        'flex flex-1 sm:flex-col sm:items-start sm:max-w-[500px] lg:flex-row lg:items-center pl-4 py-4 pr-6 w-full sm:w-auto h-auto whitespace-normal gap-4'
      }
      iconProps={{
        className:
          'shrink-0 rounded-full bg-white border border-black/15 w-8 h-8 p-2 text-black stroke-2'
      }}
      loader={() => <Spinner size={'large'} />}
      {...rest}
    >
      <div className={'flex flex-col items-start text-left gap-y-1 '}>
        <span className={'text-sm'}>{label}</span>
        <p className={'font-normal text-xs'}>{message}</p>
      </div>
    </Button>
  );
};
