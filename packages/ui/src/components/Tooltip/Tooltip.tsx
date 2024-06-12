import React from 'react';
import ReactDOM from 'react-dom';
import { Tooltip as BaseTooltip, ITooltip } from 'react-tooltip';
import { classNames } from '../../utils/classNames';

export type TooltipProps = ITooltip & {
  title?: React.ReactNode;
};

// Create root level element for react-tooltips
const domNode = document.createElement('div');
document.body.appendChild(domNode);

// Wrapper component to portal react-tooltips
export function BodyPortal({ children }) {
  return ReactDOM.createPortal(children, domNode);
}

export const Tooltip: React.FC<TooltipProps> = ({
  variant = 'dark',
  className,
  children,
  title,
  content = children,
  ...props
}) =>
  title || content ? (
    <BaseTooltip
      delayShow={300}
      opacity={0.95}
      className={classNames(
        'rounded !p-3 !z-50 !text-sm !font-normal max-w-[80vw] sm:max-w-lg',
        {
          '!bg-white !shadow-2xl !text-black': variant === 'light'
        },
        className
      )}
      {...props}
    >
      <div className={'space-y-1 max-w-full font-medium'}>
        {typeof title === 'string' ? <TooltipTitle>{title}</TooltipTitle> : title}
        {typeof content === 'string' ? <TooltipBody>{content}</TooltipBody> : content}
      </div>
    </BaseTooltip>
  ) : null;

export const TooltipTitle: React.FC<React.ComponentProps<'h3'>> = (props) => (
  <h3 className={classNames('truncate text-sm font-semibold', props.className)}>
    {props.children}
  </h3>
);
export const TooltipBody: React.FC<React.ComponentProps<'p'>> = (props) => (
  <p
    className={classNames(
      'max-w-full whitespace-break-spaces text-start font-medium',
      props.className
    )}
  >
    {props.children}
  </p>
);
