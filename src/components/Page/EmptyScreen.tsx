import { Button, classNames } from '#/packages/ui';
import { NavButton, NavButtonProps } from '../NavButton';

export const EmptyScreen: React.FC<{
  title?: string;
  subtitle?: string;
  Icon?: any;
  buttonLabel?: string;
  buttonProps?: NavButtonProps;
  buttonOnClick?: () => void;
  secondaryButtonLabel?: string;
  secondaryButtonProps?: NavButtonProps;
  className?: string;
}> = ({
  title,
  subtitle,
  Icon,
  buttonLabel,
  buttonProps,
  secondaryButtonLabel,
  secondaryButtonProps,
  buttonOnClick,
  className
}) => {
  return (
    <div
      className={classNames(
        'flex flex-col w-full items-center justify-center p-2 sm:p-20',
        className
      )}
    >
      <div className={'flex flex-1 flex-col space-y-4 items-center text-left max-w-[600px]'}>
        <div className={'flex flex-1 flex-col space-y-6 items-center text-left max-w-[600px]'}>
          {Icon ? (
            <div className={'flex items-center justify-center bg-secondary-100 rounded-full p-7'}>
              <Icon className={'w-7 h-7 text-secondary-800'} />
            </div>
          ) : null}
          <div>
            {title ? (
              <h1 className={'text-gray-750 text-xl font-medium text-center mb-2'}>{title}</h1>
            ) : null}
            {subtitle ? (
              <h2 className={'text-gray-500 text-sm font-normal text-center mb-2'}>{subtitle}</h2>
            ) : null}
          </div>
          {buttonLabel ? (
            buttonOnClick ? (
              <Button
                color={'primary'}
                size={'xl'}
                prefetch
                {...buttonProps}
                onClick={buttonOnClick}
              >
                {buttonLabel}
              </Button>
            ) : (
              <NavButton color={'primary'} size={'xl'} prefetch {...buttonProps}>
                {buttonLabel}
              </NavButton>
            )
          ) : null}
        </div>
        {secondaryButtonLabel ? (
          <NavButton
            size={'lg'}
            color={'primary'}
            weight={'ghost'}
            prefetch
            {...secondaryButtonProps}
          >
            {secondaryButtonLabel}
          </NavButton>
        ) : null}
      </div>
    </div>
  );
};
