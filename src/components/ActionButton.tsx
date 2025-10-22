import { ChevronRightIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Button, ButtonProps, Spinner, classNames } from '#/packages/ui';

export interface ActionButtonProps extends Omit<ButtonProps, 'icon'> {
  label: React.ReactNode;
  message: React.ReactNode;
  icon: React.ComponentType<any>;
  iconColor?: string;
  labelClassName?: string;
  withChevron?: boolean;
  isPro?: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = (props) => {
  const {
    label,
    message,
    icon: Icon,
    iconColor = 'black',
    labelClassName,
    className,
    withChevron = false,
    isPro,
    ...rest
  } = props;

  return (
    <Button
      color={'secondary'}
      weight={'solid'}
      size={'lg'}
      className={classNames(
        'flex flex-1 md:flex-col md:items-start md:max-w-[500px] lg:flex-row lg:items-center p-3 pr-4 sm:p-4 sm:pr-6 w-full h-auto whitespace-normal gap-4',
        'border border-dark-100] w-full',

        props.color === 'primary' ? 'bg-primary-100' : '',
        'bg-secondary-100 text-dark-950 hover:bg-secondary-300 hover:border-dark-100] hover:text-dark-950',
        className
      )}
      {...rest}
      icon={(props) => (
        <div
          className={'shrink-0 rounded-full bg-white  border-2 border-neutral-300 max-lg:hidden'}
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
      <div className='flex flex-row items-center justify-center w-full gap-x-2'>
        <div className={'flex flex-col items-start text-left gap-y-1'}>
          <div className={'flex items-center gap-2.5 sm:gap-3'}>
            <div className={'shrink-0 rounded-full bg-white border border-black/10 lg:hidden'}>
              <Icon
                className={classNames('w-4 h-4 m-2 text-black stroke-2', `text-${iconColor}`)}
              />
            </div>
            <div>
              <span className={classNames('text-sm text-black', labelClassName)}>{label}</span>
              {isPro ? (
                <span className='inline-block text-xs bg-secondary-300 text-secondary-800 rounded-full px-2 py-1 ml-2 -translate-y-px'>
                  Professional
                </span>
              ) : null}
            </div>
          </div>
          <p className={'font-normal text-xs'}>{message}</p>
        </div>

        {withChevron && (
          <ChevronRightIcon className='w-6 min-w-6 h-6 min-h-6 text-gray-400/50 ml-auto mr-0' />
        )}
      </div>
    </Button>
  );
};
