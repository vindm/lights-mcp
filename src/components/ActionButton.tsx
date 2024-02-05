import React from 'react';
import { Button, ButtonProps, classNames, Spinner } from '#/packages/ui';

export interface ActionButtonProps extends ButtonProps {
  label: React.ReactNode;
  message: React.ReactNode;
}

export const ActionButton: React.FC<ActionButtonProps> = (props) => {
  const { label, message, icon: Icon, iconColor = 'black', ...rest } = props;

  console.log(iconColor);

  return (
    <Button
      color={'tertiary'}
      size={'lg'}
      className={
        'flex flex-1 sm:flex-col sm:items-start sm:max-w-[500px] lg:flex-row lg:items-center pl-4 py-4 pr-6 w-full sm:w-auto h-auto whitespace-normal gap-4'
      }
      {...rest}
      icon={(props) => (
        <div
          className={classNames(
            'shrink-0 rounded-full bg-white border border-black/15'
            // `border-${iconColor}/40`
          )}
        >
          <Icon
            {...props}
            className={classNames('w-4 h-4 text-black stroke-2 m-2', `text-${iconColor}`)}
          />
        </div>
      )}
      loader={() => <Spinner size={'large'} />}
    >
      <div className={'flex flex-col items-start text-left gap-y-1 '}>
        <span className={'text-sm'}>{label}</span>
        <p className={'font-normal text-xs'}>{message}</p>
      </div>
    </Button>
  );
};
