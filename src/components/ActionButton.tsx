import React from 'react';
import { Button, ButtonProps, Spinner, classNames } from '#/packages/ui';

export interface ActionButtonProps extends ButtonProps {
  label: React.ReactNode;
  message: React.ReactNode;
  iconColor?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = (props) => {
  const { label, message, icon: Icon, iconColor = 'black', ...rest } = props;

  return (
    <Button
      color={'tertiary'}
      size={'lg'}
      className={classNames(
        'flex flex-1 md:flex-col md:items-start md:max-w-[500px] lg:flex-row lg:items-center p-3 pr-4 sm:p-4 sm:pr-6 w-full md:w-auto h-auto whitespace-normal gap-4',
        props.color === 'primary' ? 'bg-primary-1' : ''
      )}
      {...rest}
      icon={(props) => (
        <div
          className={classNames(
            'shrink-0 rounded-full bg-white border border-black/15 max-lg:hidden'
          )}
        >
          <Icon
            {...props}
            className={classNames(
              'sm:w-4 sm:h-4 w-3 h-3 m-1 sm:m-2 text-black stroke-2',
              `text-${iconColor}`
            )}
          />
        </div>
      )}
      loader={() => <Spinner size={'large'} />}
    >
      <div className={'flex flex-col items-start text-left gap-y-1.5'}>
        <div className={'flex items-center gap-2.5 sm:gap-3'}>
          <div
            className={classNames(
              'shrink-0 rounded-full bg-white border border-black/10 lg:hidden'
              // `border-${iconColor}/40`
            )}
          >
            <Icon className={classNames('w-4 h-4 m-1 text-black stroke-2', `text-${iconColor}`)} />
          </div>
          <span className={'text-sm text-black'}>{label}</span>
        </div>
        <p className={'font-normal text-xs'}>{message}</p>
      </div>
    </Button>
  );
};
