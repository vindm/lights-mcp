import React from 'react';
import { Button, ButtonProps, Spinner, classNames } from '#/packages/ui';
import useMobileDetect from '#/packages/ui/src/hooks/useMobileDetect';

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
      className={
        'flex flex-1 sm:flex-col sm:items-start sm: max-w-[500px] lg:flex-row lg:items-center p-3 pr-4 sm:p-4 sm:pr-6 w-full sm:w-auto h-auto whitespace-normal gap-4'
      }
      {...rest}
      icon={(props) => (
        <div
          className={classNames(
            'shrink-0 rounded-full bg-white border border-black/15 hidden sm:block'
            // `border-${iconColor}/40`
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
      <div className={'flex flex-col items-start text-left  gap-y-2 sm:gap-y-1 '}>
        <div className={'flex items-center gap-3'}>
          <div
            className={classNames(
              'shrink-0 rounded-full bg-white border border-black/10 sm:hidden'
              // `border-${iconColor}/40`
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
          <span className={'text-sm'}>{label}</span>
        </div>
        <p className={'font-normal text-xs'}>{message}</p>
      </div>
    </Button>
  );
};
